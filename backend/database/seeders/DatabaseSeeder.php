<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminSeeder::class,
            // On appelle le seeder Admin
            // pour créer le compte admin
            // au lancement des seeders
        ]);
    }
}
