<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AffectationControleur;
use App\Models\AffectationTractoriste;
use App\Models\Demande;
use App\Models\Notification;

class AffectationController extends Controller
{

    public function affecterControleur(Request $request)
    {
        $request->validate([
            'demande_id'    => 'required|exists:demandes,id',
            'controleur_id' => 'required|exists:users,id',
        ]);

        $demande = Demande::find($request->demande_id);

        if ($demande->statut !== 'En attente') {

            return response()->json([
                'message' => 'La demande doit être au statut En attente'
            ], 400);
        }

        $controleur = \App\Models\User::find($request->controleur_id);

        if ($controleur->role !== 'controleur') {
            return response()->json([
                'message' => 'L utilisateur sélectionné n est pas un contrôleur'
            ], 400);
        }

        $affectation = AffectationControleur::create([
            'demande_id'    => $request->demande_id,
            'controleur_id' => $request->controleur_id,
            'admin_id'      => $request->user()->id,
        ]);

        $demande->update(['statut' => 'Visite confirmée']);

        Notification::create([
            'utilisateur_id' => $request->controleur_id,
            'demande_id'     => $demande->id,
            'message'        => 'Une visite de terrain vous a été affectée',
            'lu'             => false,
        ]);

        return response()->json([
            'message'     => 'Contrôleur affecté avec succès',
            'affectation' => $affectation
        ], 201);
    }

    public function affecterTractoriste(Request $request)
    {
        $request->validate([
            'demande_id'       => 'required|exists:demandes,id',
            'tractoriste_id'   => 'required|exists:users,id',
            'date_prestation'  => 'required|date|after_or_equal:today',
            // date_prestation obligatoire
            // doit être une date valide
            // after_or_equal:today = pas dans le passé
        ]);

        $demande = Demande::find($request->demande_id);

        if ($demande->statut !== 'Prestation confirmée') {
            return response()->json([
                'message' => 'La demande doit etre au statut Prestation confirmee'
            ], 400);
        }

        $tractoriste = \App\Models\User::find($request->tractoriste_id);

        if ($tractoriste->role !== 'tractoriste') {
            return response()->json([
                'message' => 'L utilisateur selectionne n est pas un tractoriste'
            ], 400);
        }

        $affectation = AffectationTractoriste::create([
            'demande_id'      => $request->demande_id,
            'tractoriste_id'  => $request->tractoriste_id,
            'admin_id'        => $request->user()->id,
            'date_prestation' => $request->date_prestation,
            // ↑ On enregistre la date de prestation
        ]);

        $demande->update(['statut' => 'En attente de démarrage']);

        Notification::create([
            'utilisateur_id' => $request->tractoriste_id,
            'demande_id'     => $demande->id,
            'message'        => 'Une prestation vous a ete affectee pour le ' .
                                date('d/m/Y', strtotime($request->date_prestation)),
            'lu'             => false,
        ]);

        return response()->json([
            'message'     => 'Tractoriste affecte avec succes',
            'affectation' => $affectation
        ], 201);
    }
}
