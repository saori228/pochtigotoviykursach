<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('credits')) {
            return;
        }

        Schema::table('credits', function (Blueprint $table) {
            if (!Schema::hasColumn('credits', 'requested_term_months')) {
                $table->integer('requested_term_months')->nullable()->after('monthly_income');
            }
        });
    }

    public function down(): void
    {
        if (!Schema::hasTable('credits')) {
            return;
        }

        Schema::table('credits', function (Blueprint $table) {
            if (Schema::hasColumn('credits', 'requested_term_months')) {
                $table->dropColumn('requested_term_months');
            }
        });
    }
};

