<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('affectations_tractoristes', function (Blueprint $table) {
            $table->date('date_prestation')
                  ->nullable()
                  ->after('admin_id');
        });
    }

    public function down(): void
    {
        Schema::table('affectations_tractoristes', function (Blueprint $table) {
            $table->dropColumn('date_prestation');
        });
    }
};
