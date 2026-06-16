<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demande;
use App\Models\Notification;
use App\Models\User;

class TractoristeController extends Controller
{

    public function mesPrestations(Request $request)
    {
        $prestations = Demande::with([
            'client',
            'prestations',
            'affectationTractoriste'
        ])
        ->whereHas('affectationTractoriste', function ($query) use ($request) {
            $query->where('tractoriste_id', $request->user()->id);
        })
        ->get();

        return response()->json([
            'prestations' => $prestations
        ], 200);
    }

    public function show(Request $request, $id)
    {
        $demande = Demande::with([
            'client',
            'prestations',
            'affectationTractoriste'
        ])->find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Prestation non trouvée'
            ], 404);
        }

        $affectation = $demande->affectationTractoriste;

        if (!$affectation ||
            $affectation->tractoriste_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        return response()->json([
            'demande' => $demande
        ], 200);
    }


    public function demarrer(Request $request, $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Prestation non trouvee'
            ], 404);
        }

        $affectation = $demande->affectationTractoriste;

        if (!$affectation ||
            $affectation->tractoriste_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Acces non autorise'
            ], 403);
        }

        if ($demande->statut !== 'En cours') {
            return response()->json([
                'message' => 'La prestation doit etre au statut En cours'
            ], 400);
        }

        $demande->update(['statut' => 'Démarrée']);

        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            Notification::create([
                'utilisateur_id' => $admin->id,
                'demande_id'     => $demande->id,
                'message'        => 'Le tractoriste ' .
                                    $request->user()->nom . ' ' .
                                    $request->user()->prenom .
                                    ' a demarre la prestation de la demande #' .
                                    $demande->id,
                'lu'             => false,
            ]);
        }

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'La prestation pour votre demande #' .
                                $demande->id . ' a ete demarree.',
            'lu'             => false,
        ]);

        return response()->json([
            'message' => 'Prestation demarree avec succes',
            'demande' => $demande
        ], 200);
    }

    public function terminer(Request $request, $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Prestation non trouvee'
            ], 404);
        }

        $affectation = $demande->affectationTractoriste;

        if (!$affectation ||
            $affectation->tractoriste_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Acces non autorise'
            ], 403);
        }

        if ($demande->statut !== 'Démarrée') {
            return response()->json([
                'message' => 'La prestation doit etre au statut Demarree'
            ], 400);
        }

        $demande->update(['statut' => 'Terminée']);

        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            Notification::create([
                'utilisateur_id' => $admin->id,
                'demande_id'     => $demande->id,
                'message'        => 'Le tractoriste ' .
                                    $request->user()->nom . ' ' .
                                    $request->user()->prenom .
                                    ' a termine la prestation de la demande #' .
                                    $demande->id,
                'lu'             => false,
            ]);
        }

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'La prestation pour votre demande #' .
                                $demande->id . ' a ete terminee avec succes. ' .
                                'Merci pour votre confiance.',
            'lu'             => false,
        ]);

        return response()->json([
            'message' => 'Prestation terminee avec succes',
            'demande' => $demande
        ], 200);
    }
}
