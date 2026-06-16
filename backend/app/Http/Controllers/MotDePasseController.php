<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Carbon\Carbon;

class MotDePasseController extends Controller
{

    public function envoyerLien(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {

            return response()->json([
                'message' => 'Si cet email existe, un lien a ete envoye'
            ], 200);
        }

        $token = Str::random(64);

        DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->delete();


        DB::table('password_reset_tokens')->insert([
            'email'      => $request->email,
            'token'      => Hash::make($token),

            'created_at' => Carbon::now(),
        ]);

        $lien = 'http://localhost:3000/reinitialiser-mot-de-passe/'
                . $token
                . '?email=' . urlencode($request->email);

        Mail::send('emails.reset_password', [
            'lien' => $lien,
            'user' => $user,
        ], function ($message) use ($user) {
            $message->to($user->email)
                    ->subject('Reinitialisation de votre mot de passe - SoNaMA');
        });

        return response()->json([
            'message' => 'Si cet email existe, un lien a ete envoye'
        ], 200);
    }

    public function reinitialiser(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'token'    => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $resetRecord = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->first();

        if (!$resetRecord) {
            return response()->json([
                'message' => 'Token invalide ou expire'
            ], 400);
        }

        if (!Hash::check($request->token, $resetRecord->token)) {
            return response()->json([
                'message' => 'Token invalide ou expire'
            ], 400);
        }

        $createdAt = Carbon::parse($resetRecord->created_at);
        if ($createdAt->addMinutes(60)->isPast()) {
            DB::table('password_reset_tokens')
                ->where('email', $request->email)
                ->delete();

            return response()->json([
                'message' => 'Le lien a expire. Veuillez en demander un nouveau.'
            ], 400);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'Utilisateur non trouve'
            ], 404);
        }

        $user->password = Hash::make($request->password);
        $user->save();

        DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->delete();

        $user->tokens()->delete();

        return response()->json([
            'message' => 'Mot de passe reinitialise avec succes'
        ], 200);
    }
}
