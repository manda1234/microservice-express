<?php

namespace App\Services;

use App\Mail\UserRegisteredMail;
use Illuminate\Support\Facades\Mail;

class NotificationService
{
    public function sendEmail(string $name, string $email)
    {
        Mail::to($email)->send(
            new UserRegisteredMail($name, $email)
        );
    }
}
