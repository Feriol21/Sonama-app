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
        Schema::create('prestations', function (Blueprint $table) {

            $table->id();
            // Clé primaire AUTO_INCREMENT

            $table->string('nom');
            // Nom de la prestation
            // Ex : "Labour", "Semis", "Récolte"

            $table->text('description')->nullable();
            // Description détaillée de la prestation
            // text() = pour les textes longs
            // nullable() = pas obligatoire

            $table->decimal('prix_par_hectare', 10, 2);
            // Prix de la prestation par hectare
            // decimal(10, 2) = nombre avec 2 décimales
            // 10 = nombre total de chiffres
            // 2 = chiffres après la virgule
            // Ex : 10000.00

            $table->string('photo')->nullable();
            // Chemin vers la photo de la prestation
            // Ex : "prestations/photo.jpg"
            // nullable() = pas obligatoire

            $table->enum('statut', [
                'Disponible',
                'Non disponible'
            ])->default('Disponible');
            // Statut de la prestation
            // Par défaut "Disponible"

            $table->timestamps();
            // created_at et updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prestations');
    }
};
