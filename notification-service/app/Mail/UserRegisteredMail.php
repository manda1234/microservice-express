<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;

class UserRegisteredMail extends Mailable
{
    public $name;
    public $email;

    public function __construct($name, $email)
    {
        $this->name = $name;
        $this->email = $email;
    }

    public function build()
    {
        return $this->subject('Selamat! Pendaftaran Anda Berhasil')
            ->view('emails.user_registered');
    }
}
