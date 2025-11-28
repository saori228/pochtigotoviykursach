<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('operations')) {
            return;
        }

        DB::statement("ALTER TABLE operations MODIFY COLUMN type ENUM('credit_application','credit_card_application','credit_payment','card_payment','card_withdrawal','transfer','topup','notification','credit_transfer') NOT NULL");
    }

    public function down(): void
    {
        if (!Schema::hasTable('operations')) {
            return;
        }

        DB::statement("ALTER TABLE operations MODIFY COLUMN type ENUM('credit_application','credit_card_application','credit_payment','card_payment','card_withdrawal','transfer','topup','notification') NOT NULL");
    }
};

