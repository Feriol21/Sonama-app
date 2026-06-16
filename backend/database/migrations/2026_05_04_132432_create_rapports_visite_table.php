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
        Schema::create('rapports_visite', function (Blueprint $table) {
            $table->id();
            $table->foreignId('demande_id')
                  ->constrained('demandes')
                  ->onDelete('cascade');
            $table->foreignId('controleur_id')
                  ->constrained('users')
                  ->onDelete('cascade');
            $table->decimal('superficie_constatee', 10, 2);
            $table->string('etat_terrain');
            $table->text('observations')->nullable();
            $table->enum('statut_visite', [
                'Effectuée',
                'Non effectuée'
            ])->default('Non effectuée');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rapports_visite');
    }
};
