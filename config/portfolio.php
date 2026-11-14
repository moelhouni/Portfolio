<?php

return [
    // Admin account created by `php artisan db:seed` (only if it does not exist yet).
    'admin' => [
        'name' => env('ADMIN_NAME', 'Mohamed Elhouni'),
        'email' => env('ADMIN_EMAIL', 'admin@portfolio.test'),
        'password' => env('ADMIN_PASSWORD'),
    ],

    // Disk for uploaded project screenshots: "public" locally, "s3" on hosts with a temporary filesystem.
    'images_disk' => env('PORTFOLIO_IMAGES_DISK', 'public'),
];
