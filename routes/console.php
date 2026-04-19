<?php

use Illuminate\Support\Facades\Schedule;

/**
 * Process any queued registration jobs once a minute on shared hosting
 * (Hostinger etc.) where we can't keep `queue:work` running permanently.
 *
 * --stop-when-empty: exit as soon as the queue drains
 * --max-time=55:     hard cap so the worker never overlaps the next minute
 * withoutOverlapping: prevents two workers starting if one is still running
 */
Schedule::command('queue:work --stop-when-empty --max-time=55 --tries=6')
    ->everyMinute()
    ->withoutOverlapping()
    ->runInBackground();

/**
 * Safety net: re-dispatch any registrations that are in the DB but have
 * not yet been marked synced_at. Catches cases where the queue table was
 * wiped, or jobs got lost for any reason.
 */
Schedule::command('registrations:sync')
    ->everyFifteenMinutes()
    ->withoutOverlapping();

/**
 * Auto-retry permanently-failed jobs once a day at 3 AM.
 */
Schedule::command('queue:retry all')
    ->dailyAt('03:00');
