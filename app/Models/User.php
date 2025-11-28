<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'first_name',
        'last_name',
        'patronymic',
        'email',
        'phone',
        'passport_series',
        'passport_number',
        'passport_data',
        'birth_date',
        'inn',
        'password',
        'role_id',
        'role',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'birth_date' => 'date',
        ];
    }


    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function credits()
    {
        return $this->hasMany(Credit::class);
    }

    public function creditCard()
    {
        return $this->hasOne(CreditCard::class);
    }

    public function operations()
    {
        return $this->hasMany(Operation::class);
    }

    public function aiChatSessions()
    {
        return $this->hasMany(AiChatSession::class);
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public function hasActiveCredit()
    {
        return $this->credits()->whereIn('status', ['pending', 'approved', 'active'])->exists();
    }

    public function hasActiveCreditCard()
    {
        return $this->creditCard()->whereIn('status', ['pending', 'approved', 'active'])->exists();
    }
}
