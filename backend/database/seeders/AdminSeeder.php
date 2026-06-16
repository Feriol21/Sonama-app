<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'nom'          => 'Admin',
            // Nom de l'admin

            'prenom'       => 'SoNaMA',
            // Prénom de l'admin

            'email'        => 'admin@sonama.bj',
            // Email de l'admin
            // Tu peux le changer

            'telephone'    => '+229 51 20 90 85',
            // Téléphone de la SoNaMA

            'password'     => Hash::make('password123'),
            // Mot de passe hashé
            // Tu peux le changer
            // IMPORTANT : change ce mot de passe
            //             en production

            'role'         => 'admin',
            // On force le rôle à admin

            'adresse'      => 'Ouidah, Bénin',
            // Adresse de la SoNaMA
        ]);
    }
}