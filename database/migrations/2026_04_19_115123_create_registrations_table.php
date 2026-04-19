<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('mobile', 40);
            $table->string('email');
            $table->string('country', 120);
            $table->string('company_name')->nullable();
            $table->string('activity', 60)->nullable();
            $table->string('services')->nullable();
            $table->string('has_foreign_company', 8)->nullable();
            $table->string('hq_country', 120)->nullable();
            $table->string('legal_entity', 120)->nullable();
            $table->string('audited_financials', 8)->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('synced_at')->nullable()->index();
            $table->unsignedSmallInteger('sync_attempts')->default(0);
            $table->text('sync_error')->nullable();
            $table->timestamps();
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};
