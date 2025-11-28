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
        Schema::table('users', function (Blueprint $table) {
            $table->string('first_name')->after('name');
            $table->string('last_name')->after('first_name');
            $table->string('patronymic')->nullable()->after('last_name');
            $table->string('phone', 20)->unique()->after('email');
            $table->string('passport_data')->after('phone');
            $table->date('birth_date')->after('passport_data');
            $table->string('inn', 12)->nullable()->after('birth_date');
            $table->enum('role', ['admin', 'user'])->default('user');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['role_id']);
            $table->dropColumn([
                'first_name',
                'last_name',
                'patronymic',
                'phone',
                'passport_data',
                'birth_date',
                'inn',
                'role'
            ]);
        });
    }
};
