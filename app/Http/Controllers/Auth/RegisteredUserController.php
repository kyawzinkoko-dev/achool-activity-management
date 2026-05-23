<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Major; // Added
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
        return Inertia::render('Auth/Register', [
            'majors' => Major::all(['id', 'name']) // Pass majors to the frontend
        ]);
    }

    /**
     * Handle an incoming registration request.
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                'unique:users,email' // Returns "The email has already been taken."
            ],
            'roll_no' => [
                'required',
                'string',
                'max:50',
                'unique:users,roll_no' // Returns "The roll no has already been taken."
            ],
            'major_id' => 'required|exists:majors,id',
            'year' => 'required|string',
            'password' => [
                'required',
                'confirmed', // Automatically checks if password matches password_confirmation
                Rules\Password::defaults()
            ],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'roll_no' => $request->roll_no,
            'major_id' => $request->major_id,
            'year' => $request->year,
            'password' => Hash::make($request->password),
            'role' => 'student',
        ]);

        event(new Registered($user));
        Auth::login($user);

        return redirect()->route($user->dashboardRoute());
    }
}
