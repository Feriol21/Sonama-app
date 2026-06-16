<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AffectationControleur extends Model
{
    use HasFactory;

    protected $table = 'affectations_controleurs';

    protected $fillable = [
        'demande_id',
        'controleur_id',
        'admin_id',
    ];

    public function demande()
    {
        return $this->belongsTo(Demande::class, 'demande_id');
    }

    public function controleur()
    {
        return $this->belongsTo(User::class, 'controleur_id');
    }

    public function admin()
    {
        return $this->belongsTo(User::class, 'admin_id');
    }
}
