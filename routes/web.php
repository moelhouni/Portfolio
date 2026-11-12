<?php

use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'home'])->name('home');
Route::get('/projects/{project}', [PortfolioController::class, 'show'])->name('projects.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::redirect('dashboard', '/admin/projects')->name('dashboard');
    Route::resource('admin/projects', ProjectController::class)
        ->except('show')->names('admin.projects');
});

require __DIR__.'/settings.php';
