<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

/**
 * Safe to run on every deploy:
 * - creates the admin account only if it does not exist yet (never overwrites the password)
 * - fills the default projects only when the projects table is empty
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $email = config('portfolio.admin.email');
        $password = config('portfolio.admin.password');

        if (! $password) {
            if (app()->isProduction()) {
                throw new RuntimeException('Set ADMIN_PASSWORD in the environment before seeding in production.');
            }
            $password = 'password'; // local development only
        }

        User::firstOrCreate(['email' => $email], [
            'name' => config('portfolio.admin.name'),
            'password' => $password,
            'email_verified_at' => now(),
        ]);

        if (Project::count() === 0) {
            $this->call(ProjectSeeder::class);
        }

        // fills only empty Arabic fields, so it is safe on every deploy
        $this->call(ProjectArabicSeeder::class);
    }
}
