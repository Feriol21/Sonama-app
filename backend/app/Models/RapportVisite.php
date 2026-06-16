<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class RapportVisite extends Model
{
    use HasFactory;

    protected $table = 'rapports_visite';

    protected $fillable = [
        'demande_id',
        'controleur_id',
        'superficie_constatee',
        'etat_terrain',
        'observations',
        'statut_visite',
    ];

    public function demande()
    {
        return $this->belongsTo(Demande::class, 'demande_id');
    }

    public function controleur()
    {
        return $this->belongsTo(User::class, 'controleur_id');
    }
}
