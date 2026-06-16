<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demande;
use App\Models\Notification;

class DemandeController extends Controller
{

    public function index()
    {
        $demandes = Demande::with([
            'client',
            'prestations',
            'affectationControleur',
            'affectationTractoriste',
            'rapportVisite',
            'facture',
            'paiement'
        ])->get();

        return response()->json([
            'demandes' => $demandes
        ], 200);
    }

    public function mesDemandes(Request $request)
    {
        $demandes = Demande::with([
            'prestations',
            'facture',
            'paiement'
        ])
        ->where('client_id', $request->user()->id)
        ->get();

        return response()->json([
            'demandes' => $demandes
        ], 200);
    }

    public function show(Request $request, $id)
    {
        $demande = Demande::with([
            'client',
            'prestations',
            'affectationControleur.controleur',
            'affectationTractoriste.tractoriste',
            'rapportVisite',
            'facture',
            'paiement'
        ])->find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Demande non trouvée'
            ], 404);
        }

        if ($request->user()->role === 'client' &&
            $demande->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        return response()->json([
            'demande' => $demande
        ], 200);
    }


    public function store(Request $request)
    {
        $request->validate([
            'prestation_ids'        => 'required|array|min:1',
            'prestation_ids.*'      => 'exists:prestations,id',
            'superficie'            => 'required|numeric|min:0',
            'localisation'          => 'required|string|max:255',
            'date_visite_souhaitee' => 'required|date|after:today',
            'heure_visite_souhaitee' => 'required|date_format:H:i',
        ]);

        $demande = Demande::create([
            'client_id'              => $request->user()->id,
            'superficie'             => $request->superficie,
            'localisation'           => $request->localisation,
            'date_visite_souhaitee'  => $request->date_visite_souhaitee,
            'heure_visite_souhaitee' => $request->heure_visite_souhaitee,
            'statut'                 => 'En attente',
        ]);

        $demande->prestations()->attach($request->prestation_ids);

        $admins = \App\Models\User::where('role', 'admin')->get();

        foreach ($admins as $admin) {
        Notification::create([
            'utilisateur_id' => $admin->id,
            'demande_id'     => $demande->id,
            'message'        => 'Nouvelle demande de prestation recue de ' .
                                $request->user()->nom . ' ' .
                                $request->user()->prenom .
                                ' pour ' . $demande->superficie . ' ha a ' .
                                $demande->localisation,
            'lu'             => false,
        ]);
        }

        // Notification
        Notification::create([
            'utilisateur_id' => $request->user()->id,
            'demande_id'     => $demande->id,
            'message'        => 'Votre demande de prestation a ete soumise avec succes. ' .
                                'Elle est en attente de traitement.',
            'lu'             => false,
        ]);

        return response()->json([
            'message' => 'Demande créée avec succès',
            'demande' => $demande->load('prestations')
        ], 201);
    }

    public function annuler(Request $request, $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Demande non trouvée'
            ], 404);
        }

        if ($request->user()->role === 'client' &&
            $demande->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        if (in_array($demande->statut, ['Terminée', 'Annulée'])) {
            return response()->json([
                'message' => 'Cette demande ne peut pas être annulée'
            ], 400);
        }

        $demande->update(['statut' => 'Annulée']);

        if ($request->user()->role === 'client') {

        // Notifier les admins
        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            Notification::create([
                'utilisateur_id' => $admin->id,
                'demande_id'     => $demande->id,
                'message'        => 'La demande #' . $demande->id .
                                    ' a ete annulee par le client ' .
                                    $request->user()->nom . ' ' .
                                    $request->user()->prenom,
                'lu'             => false,
            ]);
        }

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'Votre demande #' . $demande->id .
                                ' a ete annulee avec succes.',
            'lu'             => false,
        ]);

        } else {
        // Si c'est l'admin qui annule

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'Votre demande #' . $demande->id .
                                ' a ete annulee par l\'administrateur.',
            'lu'             => false,
        ]);
    }

        return response()->json([
            'message' => 'Demande annulée avec succès',
            'demande' => $demande
        ], 200);
    }


    public function accepter(Request $request, $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Demande non trouvée'
            ], 404);
        }

        if ($demande->statut !== 'Visite effectuée') {
            return response()->json([
                'message' => 'La demande doit être au statut Visite effectuée'
            ], 400);
        }

        $demande->update(['statut' => 'Prestation acceptée']);

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'Bonne nouvelle ! Votre demande #' . $demande->id .
                                ' a ete acceptee. ' .
                                'La facture pro-forma vous sera envoyee prochainement.',
            'lu'             => false,
        ]);

        // Notifier les admins
        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            if ($admin->id !== $request->user()->id) {
                // On ne notifie pas l'admin
                // qui a fait l'action
                Notification::create([
                    'utilisateur_id' => $admin->id,
                    'demande_id'     => $demande->id,
                    'message'        => 'La demande #' . $demande->id .
                                        ' du client ' . $demande->client->nom .
                                        ' ' . $demande->client->prenom .
                                        ' a ete acceptee.',
                    'lu'             => false,
                ]);
            }
        }

        return response()->json([
            'message' => 'Demande acceptée avec succès',
            'demande' => $demande
        ], 200);
    }

    public function refuser(Request $request, $id)
    {
        $demande = Demande::find($id);

        if (!$demande) {
            return response()->json([
                'message' => 'Demande non trouvée'
            ], 404);
        }

        $request->validate([
            'motif_refus' => 'required|string',
        ]);

        if ($demande->statut !== 'Visite effectuée') {
            return response()->json([
                'message' => 'La demande doit être au statut Visite effectuée'
            ], 400);
        }

        $demande->update([
            'statut'      => 'Prestation refusée',
            'motif_refus' => $request->motif_refus,
        ]);

        // Notifier le client
        Notification::create([
            'utilisateur_id' => $demande->client_id,
            'demande_id'     => $demande->id,
            'message'        => 'Votre demande #' . $demande->id .
                                ' a malheureusement ete refusee. ' .
                                'Motif : ' . $request->motif_refus,
            'lu'             => false,
        ]);

        // Notifier les admins
        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            if ($admin->id !== $request->user()->id) {
                Notification::create([
                    'utilisateur_id' => $admin->id,
                    'demande_id'     => $demande->id,
                    'message'        => 'La demande #' . $demande->id .
                                        ' du client ' . $demande->client->nom .
                                        ' a ete refusee. Motif : ' .
                                        $request->motif_refus,
                    'lu'             => false,
                ]);
            }
        }

        return response()->json([
            'message' => 'Demande refusée avec succès',
            'demande' => $demande
        ], 200);
    }
}
