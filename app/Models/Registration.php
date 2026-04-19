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

    public function toSheetRow(): array
    {
        return [
            'submitted_at' => $this->created_at?->toDateTimeString() ?? '',
            'name' => (string) $this->name,
            'mobile' => (string) $this->mobile,
            'email' => (string) $this->email,
            'country' => (string) $this->country,
            'company_name' => (string) $this->company_name,
            'activity' => (string) $this->activity,
            'services' => (string) $this->services,
            'has_foreign_company' => (string) $this->has_foreign_company,
            'hq_country' => (string) $this->hq_country,
            'legal_entity' => (string) $this->legal_entity,
            'audited_financials' => (string) $this->audited_financials,
            'notes' => (string) $this->notes,
        ];
    }
}
