<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AffectationTractoriste extends Model
{
     use HasFactory;

    protected $table = 'affectations_tractoristes';

    protected $fillable = [
        'demande_id',
        'tractoriste_id',
        'admin_id',
        'date_prestation',
    ];

    public function demande()
    {
        return $this->belongsTo(Demande::class, 'demande_id');
    }

    public function tractoriste()
    {
        return $this->belongsTo(User::class, 'tractoriste_id');
    }

    public function admin()
    {
        return $this->belongsTo(User::class, 'admin_id');
    }
}
