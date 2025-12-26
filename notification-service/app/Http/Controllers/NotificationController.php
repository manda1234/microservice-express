<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\UserRegisteredMail;

class NotificationController extends Controller
{
    public function notify(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email'
        ]);

        Mail::to($request->email)
            ->send(new UserRegisteredMail(
                $request->name,
                $request->email
            ));

        return response()->json([
            'status' => 'sent'
        ]);
    }
}
