<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Paiement;
use App\Models\Demande;
use App\Models\Notification;
use App\Models\User;

class PaiementController extends Controller
{

    public function index()
    {
        $paiements = Paiement::with([
            'demande.client',
            'demande.prestations'
        ])->get();

        return response()->json([
            'paiements' => $paiements
        ], 200);
    }

    public function show(Request $request, $demande_id)
    {
        $paiement = Paiement::with('demande.client')
                            ->where('demande_id', $demande_id)
                            ->first();

        if (!$paiement) {
            return response()->json([
                'message' => 'Paiement non trouvé'
            ], 404);
        }

        if ($request->user()->role === 'client' &&
            $paiement->demande->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        return response()->json([
            'paiement' => $paiement
        ], 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'demande_id'    => 'required|exists:demandes,id',
            'montant'       => 'required|numeric|min:0',
            'mode_paiement' => 'required|string|max:255',
            'reference'     => 'nullable|string|max:255',
        ]);

        $demande = Demande::find($request->demande_id);

        if ($demande->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        if ($demande->statut !== 'En attente de paiement') {
            return response()->json([
                'message' => 'La demande doit être au statut En attente de paiement'
            ], 400);
        }

        $paiement = Paiement::create([
            'demande_id'    => $request->demande_id,
            'montant'       => $request->montant,
            'mode_paiement' => $request->mode_paiement,
            'reference'     => $request->reference,
            'statut'        => 'Payé',
        ]);

        $demande->update(['statut' => 'Prestation confirmée']);

        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            Notification::create([
                'utilisateur_id' => $admin->id,
                'demande_id'     => $demande->id,
                'message'        => 'Le client ' .
                                    $request->user()->nom . ' ' .
                                    $request->user()->prenom .
                                    ' a effectue le paiement de ' .
                                    number_format($request->montant, 0, ',', ' ') .
                                    ' FCFA pour la demande #' . $demande->id .
                                    ' via ' . $request->mode_paiement,
                'lu'             => false,
            ]);
        }

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $request->user()->id,
            'demande_id'     => $demande->id,
            'message'        => 'Votre paiement de ' .
                                number_format($request->montant, 0, ',', ' ') .
                                ' FCFA pour la demande #' . $demande->id .
                                ' a ete confirme avec succes. ' .
                                'Votre prestation sera bientot planifiee.',
            'lu'             => false,
        ]);

        return response()->json([
            'message'  => 'Paiement enregistré avec succès',
            'paiement' => $paiement
        ], 201);
    }
}

