<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement("ALTER TABLE demandes MODIFY statut ENUM(
            'En attente',
            'Visite confirmée',
            'Visite effectuée',
            'Prestation acceptée',
            'Prestation refusée',
            'En attente de paiement',
            'Prestation confirmée',
            'En cours',
            'Démarrée',
            'Terminée',
            'Annulée'
        ) DEFAULT 'En attente'");
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE demandes MODIFY statut ENUM(
            'En attente',
            'Visite confirmée',
            'Visite effectuée',
            'Prestation acceptée',
            'Prestation refusée',
            'En attente de paiement',
            'Prestation confirmée',
            'En cours',
            'Terminée',
            'Annulée'
        ) DEFAULT 'En attente'");
    }
};
