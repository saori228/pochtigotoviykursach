<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tariff extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'type',
        'interest_rate',
        'grace_period_days',
        'max_term_months',
        'min_amount',
        'max_amount',
        'description',
    ];

    protected $casts = [
        'interest_rate' => 'decimal:2',
        'min_amount' => 'decimal:2',
        'max_amount' => 'decimal:2',
    ];

    public function credits()
    {
        return $this->hasMany(Credit::class);
    }

    public function creditCards()
    {
        return $this->hasMany(CreditCard::class);
    }

    public function scopeForCredits($query)
    {
        return $query->where('type', 'credit');
    }

    public function scopeForCreditCards($query)
    {
        return $query->where('type', 'credit_card');
    }
}
