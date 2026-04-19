<?php

namespace App\Jobs;

use App\Models\Registration;
use App\Services\GoogleSheetsService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class ProcessRegistration implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 6;
    public int $timeout = 60;

    public function backoff(): array
    {
        return [30, 120, 600, 1800, 3600];
    }

    public function __construct(public readonly int $registrationId)
    {
    }

    public function handle(GoogleSheetsService $sheets): void
    {
        $registration = Registration::find($this->registrationId);
        if (! $registration) {
            return;
        }

        if ($registration->synced_at) {
            return;
        }

        $ok = $sheets->append($registration->toSheetRow());

        if (! $ok) {
            $registration->markFailed('GoogleSheetsService::append returned false');
            throw new \RuntimeException("Sheets append failed for registration #{$registration->id}");
        }

        $registration->markSynced();
    }

    public function failed(\Throwable $e): void
    {
        $registration = Registration::find($this->registrationId);
        if ($registration) {
            $registration->markFailed($e->getMessage());
        }

        Log::channel('sheets')->critical('ProcessRegistration permanently failed', [
            'registration_id' => $this->registrationId,
            'email' => $registration?->email,
            'message' => $e->getMessage(),
        ]);
    }
}
