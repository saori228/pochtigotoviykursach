<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Operation extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'type',
        'description',
        'amount',
        'status',
        'related_credit_id',
        'related_card_id',
        'metadata',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'metadata' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function credit()
    {
        return $this->belongsTo(Credit::class, 'related_credit_id');
    }

    public function creditCard()
    {
        return $this->belongsTo(CreditCard::class, 'related_card_id');
    }
}
