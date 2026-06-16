<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\RapportVisite;
use App\Models\Demande;
use App\Models\Notification;
use App\Models\User;

class RapportVisiteController extends Controller
{

    public function mesVisites(Request $request)
    {
        $visites = Demande::with([
            'client',
            'prestations',
            'affectationControleur'
        ])
        ->whereHas('affectationControleur', function ($query) use ($request) {
            $query->where('controleur_id', $request->user()->id);
        })
        ->get();

        return response()->json([
            'visites' => $visites
        ], 200);
    }

    public function show($demande_id)
    {
        $rapport = RapportVisite::with(['demande', 'controleur'])
                                ->where('demande_id', $demande_id)
                                ->first();

        if (!$rapport) {
            return response()->json([
                'message' => 'Rapport non trouvé'
            ], 404);
        }

        return response()->json([
            'rapport' => $rapport
        ], 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'demande_id'           => 'required|exists:demandes,id',
            'superficie_constatee' => 'required|numeric|min:0',
            'etat_terrain'         => 'required|string|max:255',
            'observations'         => 'nullable|string',
        ]);

        $demande = Demande::find($request->demande_id);

        if ($demande->statut !== 'Visite confirmée') {
            return response()->json([
                'message' => 'La demande doit être au statut Visite confirmée'
            ], 400);
        }

        $affectation = $demande->affectationControleur;

        if ($affectation->controleur_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Vous n êtes pas le contrôleur affecté à cette demande'
            ], 403);
        }

        $rapport = RapportVisite::create([
            'demande_id'           => $request->demande_id,
            'controleur_id'        => $request->user()->id,
            'superficie_constatee' => $request->superficie_constatee,
            'etat_terrain'         => $request->etat_terrain,
            'observations'         => $request->observations,
            'statut_visite'        => 'Effectuée',
        ]);

        $demande->update(['statut' => 'Visite effectuée']);

        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            Notification::create([
                'utilisateur_id' => $admin->id,
                'demande_id'     => $demande->id,
                'message'        => 'Le controleur ' .
                                    $request->user()->nom . ' ' .
                                    $request->user()->prenom .
                                    ' a soumis le rapport de visite pour la demande #' .
                                    $demande->id . '. ' .
                                    'Superficie constatee : ' .
                                    $request->superficie_constatee . ' ha. ' .
                                    'Etat du terrain : ' . $request->etat_terrain,
                'lu'             => false,
            ]);
        }

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'La visite de terrain pour votre demande #' .
                                $demande->id . ' a ete effectuee. ' .
                                'Le rapport est en cours d\'analyse.',
            'lu'             => false,
        ]);

        return response()->json([
            'message' => 'Rapport soumis avec succès',
            'rapport' => $rapport
        ], 201);
    }


    public function updateStatut(Request $request, $id)
    {
        $rapport = RapportVisite::find($id);

        if (!$rapport) {
            return response()->json([
                'message' => 'Rapport non trouvé'
            ], 404);
        }

        $request->validate([
            'statut_visite' => 'required|in:Effectuée,Non effectuée',
        ]);

        if ($rapport->controleur_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        $rapport->update([
            'statut_visite' => $request->statut_visite
        ]);

        return response()->json([
            'message' => 'Statut mis à jour avec succès',
            'rapport' => $rapport
        ], 200);
    }
}
