<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Local admin account (factory password is "password") — change it after first login.
        User::firstOrCreate(['email' => 'admin@portfolio.test'], [
            'name' => 'Mohamed H. Elhouni',
            'password' => 'password',
            'email_verified_at' => now(),
        ]);

        $this->call(ProjectSeeder::class);
    }
}
