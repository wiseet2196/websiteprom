<?php

namespace App\Services;

use Google\Client;
use Google\Service\Sheets;
use Google\Service\Sheets\AddSheetRequest;
use Google\Service\Sheets\BatchUpdateSpreadsheetRequest;
use Google\Service\Sheets\Request as SheetsRequest;
use Google\Service\Sheets\SheetProperties;
use Google\Service\Sheets\ValueRange;
use Illuminate\Support\Facades\Log;

class GoogleSheetsService
{
    private const HEADERS = [
        'تاريخ التسجيل', 'الاسم', 'رقم الجوال', 'البريد الإلكتروني',
        'بلد الإقامة', 'اسم الشركة', 'النشاط', 'الخدمات المطلوبة',
        'يوجد شركة خارج السعودية؟', 'بلد المقر الرئيسي', 'الشكل القانوني',
        'قوائم مالية مدققة؟', 'ملاحظات',
    ];

    private const MAX_ATTEMPTS = 3;
    private const BACKOFF_MS = [0, 1000, 3000];

    public function append(array $data): bool
    {
        $spreadsheetId = config('services.google_sheets.spreadsheet_id');
        $credentialsPath = config('services.google_sheets.credentials_path');
        $sheetName = config('services.google_sheets.sheet_name', 'Registrations');
        $log = Log::channel('sheets');

        if (blank($spreadsheetId) || blank($credentialsPath) || ! is_file($credentialsPath)) {
            $log->warning('append aborted — missing configuration', [
                'has_spreadsheet_id' => ! blank($spreadsheetId),
                'credentials_exists' => $credentialsPath && is_file($credentialsPath),
            ]);
            return false;
        }

        $row = array_map(fn ($v) => (string) $v, array_values($data));
        $row = array_pad(array_slice($row, 0, count(self::HEADERS)), count(self::HEADERS), '');
        $context = ['email' => $data[3] ?? null, 'name' => $data[1] ?? null];

        for ($attempt = 1; $attempt <= self::MAX_ATTEMPTS; $attempt++) {
            if ($attempt > 1) {
                $delayMs = self::BACKOFF_MS[$attempt - 1] ?? 3000;
                $log->info("retrying append (attempt {$attempt}/".self::MAX_ATTEMPTS.")", $context + ['delay_ms' => $delayMs]);
                usleep($delayMs * 1000);
            }

            try {
                $service = $this->service($credentialsPath);
                $this->ensureSheetExists($service, $spreadsheetId, $sheetName);
                $this->ensureHeaderRow($service, $spreadsheetId, $sheetName);

                $service->spreadsheets_values->append(
                    $spreadsheetId,
                    $sheetName . '!A1',
                    new ValueRange(['values' => [$row]]),
                    ['valueInputOption' => 'RAW', 'insertDataOption' => 'INSERT_ROWS']
                );

                $log->info('append ok', $context + ['attempt' => $attempt]);
                return true;
            } catch (\Throwable $e) {
                $log->error("append failed (attempt {$attempt})", $context + [
                    'message' => $this->shortenMessage($e->getMessage()),
                    'class' => $e::class,
                ]);
            }
        }

        $log->critical('append gave up after '.self::MAX_ATTEMPTS.' attempts', $context + ['row' => $row]);
        return false;
    }

    private function service(string $credentialsPath): Sheets
    {
        $client = new Client();
        $client->setAuthConfig($credentialsPath);
        $client->setScopes([Sheets::SPREADSHEETS]);

        return new Sheets($client);
    }

    private function ensureSheetExists(Sheets $service, string $spreadsheetId, string $sheetName): void
    {
        $spreadsheet = $service->spreadsheets->get($spreadsheetId);
        foreach ($spreadsheet->getSheets() as $sheet) {
            if ($sheet->getProperties()->getTitle() === $sheetName) {
                return;
            }
        }

        $request = new SheetsRequest([
            'addSheet' => new AddSheetRequest([
                'properties' => new SheetProperties(['title' => $sheetName]),
            ]),
        ]);

        $service->spreadsheets->batchUpdate(
            $spreadsheetId,
            new BatchUpdateSpreadsheetRequest(['requests' => [$request]])
        );
    }

    private function ensureHeaderRow(Sheets $service, string $spreadsheetId, string $sheetName): void
    {
        $range = $sheetName . '!A1:' . $this->columnLetter(count(self::HEADERS)) . '1';

        $existing = $service->spreadsheets_values->get($spreadsheetId, $range);
        $values = $existing->getValues();

        if (! empty($values) && ! empty($values[0])) {
            return;
        }

        $service->spreadsheets_values->update(
            $spreadsheetId,
            $range,
            new ValueRange(['values' => [self::HEADERS]]),
            ['valueInputOption' => 'RAW']
        );
    }

    private function columnLetter(int $n): string
    {
        $letter = '';
        while ($n > 0) {
            $n--;
            $letter = chr(65 + ($n % 26)) . $letter;
            $n = intdiv($n, 26);
        }
        return $letter;
    }

    private function shortenMessage(string $message, int $max = 600): string
    {
        return mb_strlen($message) > $max ? mb_substr($message, 0, $max) . '…' : $message;
    }
}
