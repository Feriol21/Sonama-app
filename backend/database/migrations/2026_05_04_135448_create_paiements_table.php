<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('paiements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('demande_id')
                  ->constrained('demandes')
                  ->onDelete('cascade');
            $table->decimal('montant', 10, 2);
            $table->string('mode_paiement');
            $table->string('reference')->nullable();
            $table->enum('statut', [
                'En attente',
                'Payé',
                'Échoué'
            ])->default('En attente');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('paiements');
    }
};
