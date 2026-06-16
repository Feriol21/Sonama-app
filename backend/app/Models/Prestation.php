<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Prestation extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'description',
        'prix_par_hectare',
        'photo',
        'statut',
    ];

    public function demandes()
    {
        return $this->belongsToMany(Demande::class, 'prestation_id');
    }
}
