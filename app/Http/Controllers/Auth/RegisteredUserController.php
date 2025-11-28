<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'patronymic' => 'nullable|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'phone' => ['required', 'string', 'regex:/^\+7[0-9]{10}$/', 'unique:'.User::class],
            'passport_data' => ['required', 'string', 'regex:/^[0-9]{4}\s[0-9]{6}$/'],
            'birth_date' => 'required|date|before:today',
            'inn' => ['nullable', 'string', 'regex:/^[0-9]{12}$/'],
            'password' => ['required', 'confirmed', 'min:8', Rules\Password::defaults()],
        ], [
            'phone.regex' => 'Номер телефона должен быть в формате +7XXXXXXXXXX',
            'passport_data.regex' => 'Паспортные данные должны быть в формате XXXX XXXXXX',
            'inn.regex' => 'ИНН должен содержать 12 цифр',
            'password.min' => 'Пароль должен содержать минимум 8 символов',
        ]);

        $user = User::create([
            'name' => $request->first_name . ' ' . $request->last_name,
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'patronymic' => $request->patronymic,
            'email' => $request->email,
            'phone' => $request->phone,
            'passport_data' => $request->passport_data,
            'birth_date' => $request->birth_date,
            'inn' => $request->inn,
            'password' => Hash::make($request->password),
            'role' => 'user', // Regular user role
        ]);

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}
