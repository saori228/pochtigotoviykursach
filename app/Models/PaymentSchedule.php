<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PaymentSchedule extends Model
{
    use HasFactory;

    protected $fillable = [
        'credit_id',
        'payment_number',
        'payment_date',
        'payment_amount',
        'principal_amount',
        'interest_amount',
        'remaining_balance',
        'is_paid',
        'paid_date',
    ];

    protected $casts = [
        'payment_date' => 'date',
        'payment_amount' => 'decimal:2',
        'principal_amount' => 'decimal:2',
        'interest_amount' => 'decimal:2',
        'remaining_balance' => 'decimal:2',
        'is_paid' => 'boolean',
        'paid_date' => 'date',
    ];

    public function credit()
    {
        return $this->belongsTo(Credit::class);
    }
}
