<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
      public function inscription(Request $request)
    {
        $request->validate([
            'nom'          => 'nullable|string|max:100',
            'prenom'       => 'nullable|string|max:100',
            'email'        => 'required|email|unique:users',
            'telephone'    => 'nullable|string|max:20',
            'password'     => 'required|string|confirmed',
                              Password::min(8)->mixedCase()->numbers()->symbols(),
            'rccm'         => 'nullable|string|max:255',
            'ifu'          => 'nullable|string|max:255',
            'adresse'      => 'nullable|string|max:255',
        ]);

        $user = User::create([
            'email'        => $request->email,
            'password'     => Hash::make($request->password),
            'role'         => 'client',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Inscription réussie',
            'token'   => $token,
            'user'    => $user,
        ], 201);
    }

    public function connexion(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Email ou mot de passe incorrect'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'token'   => $token,
            'user'    => $user,
            'role'    => $user->role,
        ], 200);
    }

    public function deconnexion(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie'
        ], 200);
    }
}
