<?php

namespace App\Console\Commands;

use App\Jobs\ProcessRegistration;
use App\Models\Registration;
use Illuminate\Console\Command;

class SyncRegistrations extends Command
{
    protected $signature = 'registrations:sync {--limit=100 : Max rows to dispatch per run}';

    protected $description = 'Re-dispatch any registrations that have not been synced to Google Sheets yet';

    public function handle(): int
    {
        $limit = (int) $this->option('limit');

        $unsynced = Registration::whereNull('synced_at')
            ->orderBy('created_at')
            ->limit($limit)
            ->get(['id', 'email']);

        if ($unsynced->isEmpty()) {
            $this->info('No unsynced registrations.');
            return self::SUCCESS;
        }

        foreach ($unsynced as $registration) {
            ProcessRegistration::dispatch($registration->id);
        }

        $this->info("Dispatched {$unsynced->count()} registration(s) for sync.");
        return self::SUCCESS;
    }
}
