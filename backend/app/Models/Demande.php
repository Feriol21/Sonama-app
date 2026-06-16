<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Demande extends Model
{
     use HasFactory;

    protected $fillable = [
        'client_id',
        'superficie',
        'localisation',
        'date_visite_souhaitee',
        'heure_visite_souhaitee',
        'statut',
        'motif_refus',
    ];

    public function client()
    {
        return $this->belongsTo(User::class, 'client_id');
    }

    public function prestations()
    {
        return $this->belongsToMany(Prestation::class, 'demande_prestation');
    }

    public function affectationControleur()
    {
        return $this->hasOne(AffectationControleur::class, 'demande_id');
    }

    public function affectationTractoriste()
    {
        return $this->hasOne(AffectationTractoriste::class, 'demande_id');
    }

    public function rapportVisite()
    {
        return $this->hasOne(RapportVisite::class, 'demande_id');
    }

    public function facture()
    {
        return $this->hasOne(Facture::class, 'demande_id');
    }

    public function paiement()
    {
        return $this->hasOne(Paiement::class, 'demande_id');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class, 'demande_id');
    }
}
