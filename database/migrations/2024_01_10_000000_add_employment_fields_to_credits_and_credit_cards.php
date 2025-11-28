<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Add employment fields to credits table
        Schema::table('credits', function (Blueprint $table) {
            $table->string('employment_type')->nullable()->after('status');
            $table->string('company_name')->nullable()->after('employment_type');
            $table->decimal('monthly_income', 15, 2)->nullable()->after('company_name');
        });

        // Add employment fields to credit_cards table
        Schema::table('credit_cards', function (Blueprint $table) {
            $table->string('employment_type')->nullable()->after('status');
            $table->string('company_name')->nullable()->after('employment_type');
            $table->decimal('monthly_income', 15, 2)->nullable()->after('company_name');
        });

        // Make tariff_id nullable in credits table
        Schema::table('credits', function (Blueprint $table) {
            $table->foreignId('tariff_id')->nullable()->change();
            $table->integer('term_months')->nullable()->change();
            $table->decimal('monthly_payment', 15, 2)->nullable()->change();
            $table->date('next_payment_date')->nullable()->change();
        });

        // Make tariff_id and card_number nullable in credit_cards table
        Schema::table('credit_cards', function (Blueprint $table) {
            $table->foreignId('tariff_id')->nullable()->change();
            $table->string('card_number', 16)->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('credits', function (Blueprint $table) {
            $table->dropColumn(['employment_type', 'company_name', 'monthly_income']);
        });

        Schema::table('credit_cards', function (Blueprint $table) {
            $table->dropColumn(['employment_type', 'company_name', 'monthly_income']);
        });
    }
};
