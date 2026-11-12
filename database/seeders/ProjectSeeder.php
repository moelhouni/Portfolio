<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            ['Internal Ticketing System', 'Work', 'Support-ticket platform with role-based workflows for employees, technicians, managers and admins.', ['Laravel', 'React', 'Inertia', 'MySQL'], '#ff4d8d', true],
            ['Employee & Visitor ID Cards', 'Work', 'Design, customize and print employee and visitor cards with QR codes and print-ready layouts.', ['Laravel', 'React', 'Inertia'], '#4dc3ff', true],
            ['IT Asset Management', 'Work', 'Organize company devices, assignments and inventory in one place.', ['Laravel', 'React', 'Inertia'], '#ffb84d', true],
            ['HR Portal', 'Work', 'Employee records, leave requests and approval workflows.', ['Laravel', 'React', 'Inertia'], '#00e0b8', false],
            ['Company Portal', 'Work', 'Central hub that connects employees to every internal system.', ['Laravel', 'React', 'Inertia'], '#7c5cff', false],
            ['Gym Track', 'Personal', 'Log workouts and visualize progress and personal records.', ['Laravel', 'React'], '#b4ff4d', false],
            ['E-Commerce Platform', 'Personal', 'Online store with cart, checkout and an admin dashboard.', ['Laravel', 'React', 'Inertia'], '#ff7a4d', false],
            ['MAHARAT', 'Academic', 'Graduation project — web application where I designed the UI and built core features.', ['Laravel', 'React'], '#c77dff', false],
        ];

        foreach ($projects as $i => [$title, $type, $summary, $stack, $color, $featured]) {
            Project::updateOrCreate(['title' => $title], [
                'type' => $type,
                'summary' => $summary,
                'stack' => $stack,
                'color' => $color,
                'featured' => $featured,
                'sort' => $i,
            ]);
        }
    }
}
