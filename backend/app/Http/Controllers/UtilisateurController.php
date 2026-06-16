<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UtilisateurController extends Controller
{

    public function index(Request $request)
    {
        $query = User::query();
        if ($request->has('role')) {
            $query->where('role', $request->role);
        }

        $utilisateurs = $query->get();
        return response()->json([
            'utilisateurs' => $utilisateurs
        ], 200);
    }

    public function show($id)
    {
        $utilisateur = User::find($id);

        if (!$utilisateur) {
            return response()->json([
                'message' => 'Utilisateur non trouvé'
            ], 404);
        }

        return response()->json([
            'utilisateur' => $utilisateur
        ], 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nom'               => 'required|string|max:100',
            'prenom'            => 'required|string|max:100',
            'email'             => 'required|email|unique:users',
            'telephone'         => 'required|string|max:20',
            'password'          => 'required|string|min:8',
            'role'              => 'required|in:admin,controleur,tractoriste',
            'adresse'           => 'nullable|string|max:255',
            'zone_intervention' => 'required_if:role,controleur|nullable|string',
            'numero_permis'     => 'required_if:role,tractoriste|nullable|string',
        ]);

        $utilisateur = User::create([
            'nom'               => $request->nom,
            'prenom'            => $request->prenom,
            'email'             => $request->email,
            'telephone'         => $request->telephone,
            'password'          => Hash::make($request->password),
            'role'              => $request->role,
            'adresse'           => $request->adresse,
            'zone_intervention' => $request->zone_intervention,
            'numero_permis'     => $request->numero_permis,
        ]);

        return response()->json([
            'message'      => 'Utilisateur créé avec succès',
            'utilisateur'  => $utilisateur
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $utilisateur = User::find($id);

        if (!$utilisateur) {
            return response()->json([
                'message' => 'Utilisateur non trouvé'
            ], 404);
        }

        $request->validate([
            'nom'               => 'nullable|string|max:100',
            'prenom'            => 'nullable|string|max:100',
            'email'             => 'nullable|email|unique:users,email,' . $id,
            'telephone'         => 'nullable|string|max:20',
            'adresse'           => 'nullable|string|max:255',
            'zone_intervention' => 'nullable|string',
            'numero_permis'     => 'nullable|string',
        ]);

        $utilisateur->update($request->only([
            'nom',
            'prenom',
            'email',
            'telephone',
            'adresse',
            'zone_intervention',
            'numero_permis',
        ]));

        return response()->json([
            'message'     => 'Utilisateur modifié avec succès',
            'utilisateur' => $utilisateur
        ], 200);
    }

    public function destroy(Request $request, $id)
    {
        $utilisateur = User::find($id);

        if (!$utilisateur) {
            return response()->json([
                'message' => 'Utilisateur non trouvé'
            ], 404);
        }

        if ($utilisateur->id === $request->user()->id) {
            return response()->json([
                'message' => 'Vous ne pouvez pas supprimer votre propre compte'
            ], 403);
        }

        $utilisateur->delete();

        return response()->json([
            'message' => 'Utilisateur supprimé avec succès'
        ], 200);
    }

    public function controleurs()
    {
        $controleurs = User::where('role', 'controleur')->get();

        return response()->json([
            'controleurs' => $controleurs
        ], 200);
    }

    public function tractoristes()
    {
        $tractoristes = User::where('role', 'tractoriste')->get();

        return response()->json([
            'tractoristes' => $tractoristes
        ], 200);
    }

    public function profil(Request $request)
    {
        return response()->json([
            'user' => $request->user()
        ], 200);
    }

    public function updateProfil(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'nom'       => 'nullable|string|max:100',
            'prenom'    => 'nullable|string|max:100',
            'email'     => 'nullable|email|unique:users,email,' . $user->id,
            'telephone' => 'nullable|string|max:20',
            'adresse'   => 'nullable|string|max:255',
            'rccm'      => 'nullable|string|max:255',
            'ifu'       => 'nullable|string|max:255',
            'zone_intervention' => 'nullable|string|max:255',
            'numero_permis'     => 'nullable|string|max:255',
            'ancien_password' => 'nullable|string',
            'password'        => 'nullable|string|min:8',
        ]);

        // Si l'utilisateur veut changer
        // son mot de passe
        if ($request->has('password') && $request->password) {

            // Vérifier l'ancien mot de passe
            if (!$request->has('ancien_password') || !$request->ancien_password) {
                return response()->json([
                    'message' => 'L ancien mot de passe est requis'
                ], 400);
            }

            if (!Hash::check($request->ancien_password, $user->password)) {
                // Hash::check compare l'ancien
                // mot de passe avec celui en base
                return response()->json([
                    'message' => 'L ancien mot de passe est incorrect'
                ], 400);
            }

            $user->password = Hash::make($request->password);
            // On hashe le nouveau mot de passe
            $user->save();
        }

        // Mettre à jour les autres champs
        $champsModifiables =[
            'nom',
            'prenom',
            'email',
            'telephone',
            'adresse',
            'rccm',
            'ifu',
            'zone_intervention',
            'numero_permis',
        ];

        foreach ($champsModifiables as $champ) {
            if ($request->exists($champ)) {
                $user->$champ = $request->$champ;
            }
        }

        $user->save();

        return response()->json([
            'message' => 'Profil modifie avec succes',
            'user'    => $user
        ], 200);
    }
}