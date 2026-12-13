<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Services\GithubContributions;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function home(GithubContributions $github): Response
    {
        return Inertia::render('public/home', [
            'projects' => Project::orderBy('sort')->get(),
            // loaded after the page so a slow GitHub never holds it up
            'contributions' => Inertia::defer(fn () => $github->get()),
            'contact' => config('portfolio.contact'),
        ]);
    }

    public function show(Project $project): Response
    {
        $ordered = Project::orderBy('sort')->get(['id', 'title', 'slug']);
        $idx = $ordered->search(fn ($p) => $p->id === $project->id);

        return Inertia::render('public/project', [
            'project' => $project,
            'next' => $ordered[($idx + 1) % $ordered->count()],
        ]);
    }
}
