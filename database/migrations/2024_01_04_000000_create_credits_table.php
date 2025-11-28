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
        Schema::create('credits', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('tariff_id')->constrained('tariffs');
            $table->decimal('amount', 15, 2); // сумма кредита
            $table->decimal('remaining_amount', 15, 2); // остаток к оплате
            $table->integer('term_months'); // срок в месяцах
            $table->decimal('monthly_payment', 15, 2); // ежемесячный платеж
            $table->date('next_payment_date'); // дата следующего платежа
            $table->enum('status', ['pending', 'approved', 'rejected', 'active', 'closed'])->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('credits');
    }
};
