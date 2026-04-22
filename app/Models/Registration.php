<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Registration extends Model
{
    protected $fillable = [
        'name', 'mobile', 'email', 'country',
        'company_name', 'activity', 'services',
        'has_foreign_company', 'hq_country', 'legal_entity', 'audited_financials',
        'notes',
        'synced_at', 'sync_attempts', 'sync_error',
    ];

    protected $casts = [
        'synced_at' => 'datetime',
        'sync_attempts' => 'integer',
    ];

    public function markSynced(): void
    {
        $this->forceFill([
            'synced_at' => now(),
            'sync_error' => null,
        ])->save();
    }

    public function markFailed(string $error): void
    {
        $this->forceFill([
            'sync_attempts' => $this->sync_attempts + 1,
            'sync_error' => substr($error, 0, 1000),
        ])->save();
    }

    private const ACTIVITY_AR = [
        'tech' => 'تقنية معلومات',
        'trade' => 'تجارة وتجزئة',
        'contracting' => 'مقاولات',
        'consulting' => 'استشارات',
        'logistics' => 'لوجستيات',
        'other' => 'أخرى',
    ];

    private const SERVICES_AR = [
        'est' => 'تأسيس شركة',
        'pr' => 'علاقات عامة',
        'hr' => 'موارد بشرية',
        'other' => 'أخرى',
    ];

    private const YES_NO_AR = ['yes' => 'نعم', 'no' => 'لا'];

    public function toSheetRow(): array
    {
        return [
            $this->created_at?->toDateTimeString() ?? '',
            (string) $this->name,
            (string) $this->mobile,
            (string) $this->email,
            (string) $this->country,
            (string) $this->company_name,
            self::ACTIVITY_AR[$this->activity] ?? (string) $this->activity,
            $this->translateServices((string) $this->services),
            self::YES_NO_AR[$this->has_foreign_company] ?? (string) $this->has_foreign_company,
            (string) $this->hq_country,
            (string) $this->legal_entity,
            self::YES_NO_AR[$this->audited_financials] ?? (string) $this->audited_financials,
            (string) $this->notes,
        ];
    }

    private function translateServices(string $csv): string
    {
        if ($csv === '') {
            return '';
        }

        $parts = array_map(
            fn (string $code) => self::SERVICES_AR[$code] ?? $code,
            array_filter(array_map('trim', explode(',', $csv)))
        );

        return implode('، ', $parts);
    }
}
