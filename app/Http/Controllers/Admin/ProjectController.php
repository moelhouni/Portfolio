<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/projects/index', [
            'projects' => Project::orderBy('sort')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/projects/form', ['project' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        Project::create($this->validated($request));

        return to_route('admin.projects.index');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('admin/projects/form', ['project' => $project]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $project->update($this->validated($request, $project));

        return to_route('admin.projects.index');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();

        return back();
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request, ?Project $project = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:120'],
            'type' => ['required', 'in:Work,Personal,Freelance,Academic'],
            'summary' => ['required', 'string', 'max:255'],
            'summary_ar' => ['nullable', 'string', 'max:255'],
            'problem_ar' => ['nullable', 'string'],
            'role_ar' => ['nullable', 'string'],
            'challenge_ar' => ['nullable', 'string'],
            'result_ar' => ['nullable', 'string'],
            'problem' => ['nullable', 'string'],
            'role' => ['nullable', 'string'],
            'challenge' => ['nullable', 'string'],
            'result' => ['nullable', 'string'],
            'stack' => ['nullable', 'string'],
            'color' => ['required', 'regex:/^#[0-9a-fA-F]{6}$/'],
            'link' => ['nullable', 'url:https,http'],
            'featured' => ['boolean'],
            'sort' => ['integer', 'min:0'],
            'image' => ['nullable', 'image', 'max:4096'],
        ]);

        $data['stack'] = array_values(array_filter(array_map('trim', explode(',', $data['stack'] ?? ''))));

        if ($request->hasFile('image')) {
            $disk = config('portfolio.images_disk');
            $path = $request->file('image')->store('projects', $disk);
            if ($path === false) {
                throw ValidationException::withMessages(['image' => 'The screenshot could not be saved. Please try again.']);
            }
            $data['image'] = Storage::disk($disk)->url($path);
        } else {
            unset($data['image']);
        }

        if (! $project || $project->title !== $data['title']) {
            $data['slug'] = null;
        }

        return $data;
    }
}
