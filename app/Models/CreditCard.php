<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CreditCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'tariff_id',
        'card_number',
        'cvv_code',
        'credit_limit',
        'available_balance',
        'debt',
        'payment_due_date',
        'status',
        'employment_type',
        'company_name',
        'monthly_income',
    ];

    protected $casts = [
        'credit_limit' => 'decimal:2',
        'available_balance' => 'decimal:2',
        'debt' => 'decimal:2',
        'payment_due_date' => 'date',
        'monthly_income' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function tariff()
    {
        return $this->belongsTo(Tariff::class);
    }

    public function operations()
    {
        return $this->hasMany(Operation::class, 'related_card_id');
    }
}
