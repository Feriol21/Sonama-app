<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Prestation;
use Illuminate\Support\Facades\Storage;

class PrestationController extends Controller
{

    public function index(Request $request)
    {
        if ($request->user()->role === 'admin') {

            $prestations = Prestation::all();
        } else {

            $prestations = Prestation::where('statut', 'Disponible')->get();
        }

        return response()->json([
            'prestations' => $prestations
        ], 200);
    }


    public function show($id)
    {
        $prestation = Prestation::find($id);

        if (!$prestation) {
            return response()->json([
                'message' => 'Prestation non trouvée'
            ], 404);
        }

        return response()->json([
            'prestation' => $prestation
        ], 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nom'              => 'required|string|max:150',
            'description'      => 'nullable|string',
            'prix_par_hectare' => 'required|numeric|min:0',
            'photo'            => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'statut'           => 'nullable|in:Disponible,Non disponible',
        ]);

        $data = [
            'nom'              => $request->nom,
            'description'      => $request->description,
            'prix_par_hectare' => $request->prix_par_hectare,
            'statut'           => $request->statut ?? 'Disponible',
        ];

        if ($request->hasFile('photo')) {

            $data['photo'] = $request->file('photo')
                                     ->store('prestations', 'public');
        }

        $prestation = Prestation::create($data);

        return response()->json([
            'message'    => 'Prestation créée avec succès',
            'prestation' => $prestation
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $prestation = Prestation::find($id);

        if (!$prestation) {
            return response()->json([
                'message' => 'Prestation non trouvée'
            ], 404);
        }

        $request->validate([
            'nom'              => 'nullable|string|max:150',
            'description'      => 'nullable|string',
            'prix_par_hectare' => 'nullable|numeric|min:0',
            'photo'            => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'statut'           => 'nullable|in:Disponible,Non disponible',
        ]);

        if ($request->hasFile('photo')) {

            if ($prestation->photo) {

                Storage::disk('public')->delete($prestation->photo);
            }

            $prestation->photo = $request->file('photo')
                                         ->store('prestations', 'public');
        }

        $prestation->update($request->only([
            'nom',
            'description',
            'prix_par_hectare',
            'statut',
        ]));

        return response()->json([
            'message'    => 'Prestation modifiée avec succès',
            'prestation' => $prestation
        ], 200);
    }

    public function destroy($id)
    {
        $prestation = Prestation::find($id);

        if (!$prestation) {
            return response()->json([
                'message' => 'Prestation non trouvée'
            ], 404);
        }

        if ($prestation->photo) {
            Storage::disk('public')->delete($prestation->photo);
        }

        $prestation->delete();

        return response()->json([
            'message' => 'Prestation supprimée avec succès'
        ], 200);
    }

    public function changerStatut(Request $request, $id)
    {
        $prestation = Prestation::find($id);

        if (!$prestation) {
            return response()->json([
                'message' => 'Prestation non trouvée'
            ], 404);
        }

        $request->validate([
            'statut' => 'required|in:Disponible,Non disponible',
        ]);

        $prestation->update([
            'statut' => $request->statut
        ]);

        return response()->json([
            'message'    => 'Statut modifié avec succès',
            'prestation' => $prestation
        ], 200);
    }
}