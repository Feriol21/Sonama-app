<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Notification;

class NotificationController extends Controller
{

    public function index(Request $request)
    {
        $notifications = Notification::with('demande')
                                     ->where('utilisateur_id', $request->user()->id)
                                     ->orderBy('created_at', 'desc')
                                     ->get();

        return response()->json([
            'notifications' => $notifications
        ], 200);
    }

    public function nonLues(Request $request)
    {
        $count = Notification::where('utilisateur_id', $request->user()->id)
                             ->where('lu', false)
                             ->count();

        return response()->json([
            'non_lues' => $count
        ], 200);
    }


    public function marquerLu(Request $request, $id)
    {
        $notification = Notification::find($id);

        if (!$notification) {
            return response()->json([
                'message' => 'Notification non trouvée'
            ], 404);
        }

        if ($notification->utilisateur_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        $notification->update(['lu' => true]);

        return response()->json([
            'message'      => 'Notification marquée comme lue',
            'notification' => $notification
        ], 200);
    }
}