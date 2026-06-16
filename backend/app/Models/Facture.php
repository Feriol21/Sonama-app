<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Facture extends Model
{
    use HasFactory;

    protected $table = 'factures';

    protected $fillable = [
        'demande_id',
        'numero_facture',
        'montant',
        'fichier_pdf',
    ];

    public function demande()
    {
        return $this->belongsTo(Demande::class, 'demande_id');
    }

}
