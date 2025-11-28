<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Credit extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'tariff_id',
        'amount',
        'remaining_amount',
        'term_months',
        'monthly_payment',
        'next_payment_date',
        'status',
        'employment_type',
        'company_name',
        'monthly_income',
        'requested_term_months',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'remaining_amount' => 'decimal:2',
        'monthly_payment' => 'decimal:2',
        'next_payment_date' => 'date',
        'monthly_income' => 'decimal:2',
        'requested_term_months' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function tariff()
    {
        return $this->belongsTo(Tariff::class);
    }

    public function paymentSchedules()
    {
        return $this->hasMany(PaymentSchedule::class);
    }

    public function operations()
    {
        return $this->hasMany(Operation::class, 'related_credit_id');
    }
}
