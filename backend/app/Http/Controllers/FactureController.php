<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Facture;
use App\Models\Demande;
use App\Models\User;
use App\Models\Notification;
use Illuminate\Support\Facades\Storage;

class FactureController extends Controller
{

    public function store(Request $request)
    {
        $request->validate([
            'demande_id'     => 'required|exists:demandes,id',
            'numero_facture' => 'required|string|max:255',
            'montant'        => 'required|numeric|min:0',
        ]);

        $demande = Demande::find($request->demande_id);

        if ($demande->statut !== 'Prestation acceptée') {
            return response()->json([
                'message' => 'La demande doit etre au statut Prestation acceptee'
            ], 400);
        }

        $facture = Facture::create([
            'demande_id'     => $request->demande_id,
            'numero_facture' => $request->numero_facture,
            'montant'        => $request->montant,
            'fichier_pdf'    => null,
        ]);

        return response()->json([
            'message'    => 'Facture creee avec succes',
            'facture_id' => $facture->id,
            'facture'    => $facture
        ], 201);
    }

    public function upload(Request $request, $id)
    {
        $request->validate([
            'fichier_pdf' => 'required|mimes:pdf|max:10240',
        ]);

        $facture = Facture::find($id);

        if (!$facture) {
            return response()->json([
                'message' => 'Facture non trouvee'
            ], 404);
        }

        if ($facture->fichier_pdf) {
            Storage::disk('public')->delete($facture->fichier_pdf);
        }

        $pdfPath = $request->file('fichier_pdf')
                           ->store('factures', 'public');

        $facture->update(['fichier_pdf' => $pdfPath]);

        $demande = Demande::find($facture->demande_id);
        $demande->update(['statut' => 'En attente de paiement']);

        // Notification au client
        Notification::create([
        'utilisateur_id' => $demande->client_id,
        'demande_id'     => $demande->id,
        'message'        => 'Votre facture pro-forma pour la demande #' .
                            $demande->id . ' est disponible. ' .
                            'Veuillez la consulter et proceder au paiement.',
        'lu'             => false,
        ]);

        return response()->json([
            'message' => 'PDF uploade avec succes',
            'facture' => $facture
        ], 200);
    }


    public function show(Request $request, $demande_id)
    {
        $facture = Facture::with('demande.client')
                         ->where('demande_id', $demande_id)
                         ->first();

        if (!$facture) {
            return response()->json([
                'message' => 'Facture non trouvee'
            ], 404);
        }

        if ($request->user()->role === 'client' &&
            $facture->demande->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Acces non autorise'
            ], 403);
        }

        return response()->json([
            'facture' => $facture
        ], 200);
    }

    public function download(Request $request, $id)
    {
        $facture = Facture::with('demande')->find($id);

        if (!$facture) {
            return response()->json([
                'message' => 'Facture non trouvee'
            ], 404);
        }

        if ($request->user()->role === 'client' &&
            $facture->demande->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Acces non autorise'
            ], 403);
        }

        if (!$facture->fichier_pdf) {
            return response()->json([
                'message' => 'Fichier PDF non disponible'
            ], 404);
        }

        return Storage::disk('public')->download(
            $facture->fichier_pdf,
            $facture->numero_facture . '.pdf'
        );
    }
}