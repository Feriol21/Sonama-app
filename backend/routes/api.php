<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UtilisateurController;
use App\Http\Controllers\PrestationController;
use App\Http\Controllers\DemandeController;
use App\Http\Controllers\AffectationController;
use App\Http\Controllers\RapportVisiteController;
use App\Http\Controllers\TractoristeController;
use App\Http\Controllers\FactureController;
use App\Http\Controllers\PaiementController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MotDePasseController;
use App\Http\Controllers\OtpController;


Route::post('/inscription', [AuthController::class, 'inscription']);
Route::post('/connexion', [AuthController::class, 'connexion']);
Route::post('/mot-de-passe-oublie', [MotDePasseController::class, 'envoyerLien']);
Route::post('/reinitialiser-mot-de-passe', [MotDePasseController::class, 'reinitialiser']);


Route::middleware('auth:sanctum')->group(function () {
    Route::post('/deconnexion', [AuthController::class, 'deconnexion']);
    
    Route::get('/prestations', [PrestationController::class, 'index']);
    Route::get('/prestations/{id}', [PrestationController::class, 'show'])->whereNumber('id');
    Route::get('/demandes/{id}', [DemandeController::class, 'show'])->whereNumber('id');

Route::middleware('role:client')->group(function () {
        Route::post('/demandes', [DemandeController::class, 'store']);
        Route::get('/demandes/mes-demandes', [DemandeController::class, 'mesDemandes']);
        Route::put('/demandes/{id}/annuler', [DemandeController::class, 'annuler'])->whereNumber('id');
        Route::get('/client/factures/{demande_id}', [FactureController::class, 'show'])->whereNumber('demande_id');
        Route::get('/client/factures/{id}/download', [FactureController::class, 'download'])->whereNumber('id');
        Route::post('/paiements', [PaiementController::class, 'store']);
        Route::get('/client/paiements/{demande_id}', [PaiementController::class, 'show'])->whereNumber('demande_id');
    });


Route::middleware('role:admin')->group(function () {
        Route::post('/prestations', [PrestationController::class, 'store']);
        Route::put('/prestations/{id}', [PrestationController::class, 'update']);
        Route::delete('/prestations/{id}', [PrestationController::class, 'destroy']);
        Route::put('/prestations/{id}/statut', [PrestationController::class, 'changerStatut']);
        Route::get('/demandes', [DemandeController::class, 'index']);
        Route::put('/demandes/{id}/annuler', [DemandeController::class, 'annuler']);
        Route::put('/demandes/{id}/accepter', [DemandeController::class, 'accepter']);
        Route::put('/demandes/{id}/refuser', [DemandeController::class, 'refuser']);

        Route::post('/affectations/controleurs', [AffectationController::class, 'affecterControleur']);
        Route::post('/affectations/tractoristes', [AffectationController::class, 'affecterTractoriste']);

        Route::get('/admin/utilisateurs', [UtilisateurController::class, 'index']);
        Route::post('/admin/utilisateurs', [UtilisateurController::class, 'store']);
        Route::get('/admin/utilisateurs/{id}', [UtilisateurController::class, 'show']);
        Route::put('/admin/utilisateurs/{id}', [UtilisateurController::class, 'update']);
        Route::delete('/admin/utilisateurs/{id}', [UtilisateurController::class, 'destroy']);
        Route::get('/utilisateurs/controleurs', [UtilisateurController::class, 'controleurs']);
        Route::get('/utilisateurs/tractoristes', [UtilisateurController::class, 'tractoristes']);

        Route::post('/factures', [FactureController::class, 'store']);
        Route::post('/factures/{id}/upload', [FactureController::class, 'upload']);
        Route::get('/factures/{demande_id}', [FactureController::class, 'show']);
        Route::get('/factures/{id}/download', [FactureController::class, 'download']);

        Route::get('/rapports/{demande_id}', [RapportVisiteController::class, 'show']);

        Route::get('/paiements', [PaiementController::class, 'index']);
        Route::get('/paiements/{demande_id}', [PaiementController::class, 'show']);

        Route::get('/dashboard', [DashboardController::class, 'index']);
    });


Route::middleware('role:controleur')->group(function () {
        Route::get('/visites', [RapportVisiteController::class, 'mesVisites']);
        Route::post('/rapports', [RapportVisiteController::class, 'store']);
        Route::put('/rapports/{id}/statut', [RapportVisiteController::class, 'updateStatut']);
    });


Route::middleware('role:tractoriste')->group(function () {
        Route::get('/tractoriste/prestations', [TractoristeController::class, 'mesPrestations']);
        Route::get('/tractoriste/prestations/{id}', [TractoristeController::class, 'show']);
        Route::put('/tractoriste/prestations/{id}/demarrer', [TractoristeController::class, 'demarrer']);
        Route::put('/tractoriste/prestations/{id}/terminer', [TractoristeController::class, 'terminer']);
    });


Route::get('/profil', [UtilisateurController::class, 'profil']);

Route::put('/profil', [UtilisateurController::class, 'updateProfil']);

Route::get('/notifications', [NotificationController::class, 'index']);

Route::put('/notifications/{id}/lu', [NotificationController::class, 'marquerLu']);

Route::get('/notifications/non-lues', [NotificationController::class, 'nonLues']);

Route::post('/otp/envoyer', [OtpController::class, 'envoyerCode']);

Route::post('/otp/verifier', [OtpController::class, 'verifierCode']);

});