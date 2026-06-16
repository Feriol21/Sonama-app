<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class OtpController extends Controller
{
    // ─────────────────────────────────────
    // ENVOYER LE CODE OTP
    // ─────────────────────────────────────

    public function envoyerCode(Request $request)
    {
        $user = $request->user();

        // Générer un code à 6 chiffres
        $code = rand(100000, 999999);

        // Stocker le code en base
        DB::table('password_reset_tokens')
            ->where('email', $user->email)
            ->delete();

        DB::table('password_reset_tokens')->insert([
            'email'      => $user->email,
            'token'      => $code,
            'created_at' => Carbon::now(),
        ]);

        // Envoyer l'email
        Mail::send('emails.otp_code', [
            'code' => $code,
            'user' => $user,
        ], function ($message) use ($user) {
            $message->to($user->email)
                    ->subject('Votre code de verification - SoNaMA');
        });

        return response()->json([
            'message' => 'Code envoye avec succes'
        ], 200);
    }

    // ─────────────────────────────────────
    // VÉRIFIER LE CODE OTP
    // ─────────────────────────────────────

    public function verifierCode(Request $request)
    {
        $request->validate([
            'code' => 'required|string|size:6',
        ]);

        $user = $request->user();

        // Chercher le code en base
        $record = DB::table('password_reset_tokens')
            ->where('email', $user->email)
            ->first();

        if (!$record) {
            return response()->json([
                'message' => 'Aucun code trouve. Veuillez en demander un nouveau.'
            ], 400);
        }

        // Vérifier le code
        if ($record->token !== $request->code) {
            return response()->json([
                'message' => 'Code incorrect'
            ], 400);
        }

        // Vérifier l'expiration (10 minutes)
        $createdAt = Carbon::parse($record->created_at);
        if ($createdAt->addMinutes(10)->isPast()) {
            DB::table('password_reset_tokens')
                ->where('email', $user->email)
                ->delete();

            return response()->json([
                'message' => 'Code expire. Veuillez en demander un nouveau.'
            ], 400);
        }

        // Marquer l'email comme vérifié
        $user->email_verified_at = now();
        $user->save();

        // Supprimer le code utilisé
        DB::table('password_reset_tokens')
            ->where('email', $user->email)
            ->delete();

        return response()->json([
            'message' => 'Email verifie avec succes'
        ], 200);
    }
}
