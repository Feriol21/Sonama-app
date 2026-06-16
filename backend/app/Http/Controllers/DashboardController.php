<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demande;
use App\Models\Paiement;
use Carbon\Carbon;

class DashboardController extends Controller
{

    public function index(Request $request)
    {
        $query = Demande::query();

        $queryPaiements = Paiement::query();

        if ($request->has('periode')) {

            $dateDebut = null;

            switch ($request->periode) {
                case 'jour':
                    $dateDebut = Carbon::today();
                    break;

                case 'semaine':
                    $dateDebut = Carbon::now()->startOfWeek();
                    break;

                case 'mois':
                    $dateDebut = Carbon::now()->startOfMonth();
                    break;
            }

            if ($dateDebut) {
                $query->where('created_at', '>=', $dateDebut);
                $queryPaiements->where('created_at', '>=', $dateDebut);
            }
        }

        if ($request->has('date_debut')) {
            $dateDebutPerso = Carbon::parse($request->date_debut)->startOfDay();

            $query->where('created_at', '>=', $dateDebutPerso);
            $queryPaiements->where('created_at', '>=', $dateDebutPerso);
        }

        if ($request->has('date_fin')) {
            $dateFinPerso = Carbon::parse($request->date_fin)->endOfDay();

            $query->where('created_at', '<=', $dateFinPerso);
            $queryPaiements->where('created_at', '<=', $dateFinPerso);
        }

        $totalDemandes = $query->count();

        $enAttente = (clone $query)
                     ->where('statut', 'En attente')
                     ->count();

        $visiteConfirmee = (clone $query)
                           ->where('statut', 'Visite confirmée')
                           ->count();

        $visiteEffectuee = (clone $query)
                           ->where('statut', 'Visite effectuée')
                           ->count();

        $acceptees = (clone $query)
                     ->where('statut', 'Prestation acceptée')
                     ->count();

        $refusees = (clone $query)
                    ->where('statut', 'Prestation refusée')
                    ->count();

        $attentePaiement = (clone $query)
                           ->where('statut', 'En attente de paiement')
                           ->count();

        $confirmees = (clone $query)
                      ->where('statut', 'Prestation confirmée')
                      ->count();

        $enCours = (clone $query)
                   ->where('statut', 'En cours')
                   ->count();

        $terminees = (clone $query)
                     ->where('statut', 'Terminée')
                     ->count();

        $annulees = (clone $query)
                    ->where('statut', 'Annulée')
                    ->count();

        $paiementsRecus = $queryPaiements
                          ->where('statut', 'Payé')
                          ->sum('montant');

        $nombrePaiements = Paiement::where('statut', 'Payé');

        if ($request->has('periode') && isset($dateDebut)) {
            $nombrePaiements->where('created_at', '>=', $dateDebut);
        }

        $nombrePaiements = $nombrePaiements->count();


        return response()->json([
            'statistiques' => [
                'total_demandes'      => $totalDemandes,
                'en_attente'          => $enAttente,
                'visite_confirmee'    => $visiteConfirmee,
                'visite_effectuee'    => $visiteEffectuee,
                'acceptees'           => $acceptees,
                'refusees'            => $refusees,
                'attente_paiement'    => $attentePaiement,
                'confirmees'          => $confirmees,
                'en_cours'            => $enCours,
                'terminees'           => $terminees,
                'annulees'            => $annulees,
                'paiements_recus'     => $paiementsRecus,
                'nombre_paiements'    => $nombrePaiements,
            ]
        ], 200);
    }
}
