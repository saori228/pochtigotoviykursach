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
        Schema::create('operations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->enum('type', [
                'credit_application',
                'credit_card_application',
                'credit_payment',
                'card_payment',
                'card_withdrawal',
                'transfer',
                'topup'
            ]);
            $table->string('description');
            $table->decimal('amount', 15, 2)->nullable();
            $table->enum('status', ['pending', 'completed', 'rejected', 'failed'])->default('completed');
            $table->foreignId('related_credit_id')->nullable()->constrained('credits')->onDelete('set null');
            $table->foreignId('related_card_id')->nullable()->constrained('credit_cards')->onDelete('set null');
            $table->json('metadata')->nullable(); // дополнительные данные
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('operations');
    }
};
