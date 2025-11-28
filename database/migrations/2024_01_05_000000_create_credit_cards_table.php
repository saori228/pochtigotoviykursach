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
        Schema::create('credit_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('tariff_id')->constrained('tariffs');
            $table->string('card_number', 16)->unique();
            $table->decimal('credit_limit', 15, 2); // кредитный лимит
            $table->decimal('available_balance', 15, 2); // доступный остаток
            $table->decimal('debt', 15, 2)->default(0); // текущий долг
            $table->date('payment_due_date')->nullable(); // дата платежа
            $table->enum('status', ['pending', 'approved', 'rejected', 'active', 'blocked', 'closed'])->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('credit_cards');
    }
};
