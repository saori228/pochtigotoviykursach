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
        Schema::create('payment_schedules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('credit_id')->constrained('credits')->onDelete('cascade');
            $table->integer('payment_number'); // номер платежа
            $table->date('payment_date'); // дата платежа
            $table->decimal('payment_amount', 15, 2); // сумма платежа
            $table->decimal('principal_amount', 15, 2); // основной долг
            $table->decimal('interest_amount', 15, 2); // проценты
            $table->decimal('remaining_balance', 15, 2); // остаток после платежа
            $table->boolean('is_paid')->default(false);
            $table->date('paid_date')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payment_schedules');
    }
};
