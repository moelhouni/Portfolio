<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PortfolioTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_shows_projects(): void
    {
        $this->seed();

        $this->get('/')->assertOk()->assertSee('O3 Employee Portal');
    }

    public function test_home_page_gets_contact_links_from_config(): void
    {
        config(['portfolio.contact' => ['whatsapp' => '100200300', 'email' => 'me@example.com']]);

        $this->get('/')->assertOk()->assertInertia(fn ($page) => $page
            ->where('contact.whatsapp', '100200300')
            ->where('contact.email', 'me@example.com'));
    }

    public function test_project_page_loads(): void
    {
        $project = Project::create(['title' => 'Test Project', 'summary' => 'Summary', 'color' => '#7c6cff']);

        $this->get("/projects/{$project->slug}")->assertOk();
    }

    public function test_guests_cannot_manage_projects(): void
    {
        $this->get('/admin/projects')->assertRedirect('/login');
        $this->post('/admin/projects', [])->assertRedirect('/login');
    }

    public function test_admin_can_create_project(): void
    {
        $this->actingAs(User::factory()->create());

        $this->post('/admin/projects', [
            'title' => 'New System',
            'type' => 'Work',
            'summary' => 'A new system',
            'stack' => 'Laravel, React',
            'color' => '#123456',
            'featured' => true,
            'sort' => 1,
        ])->assertRedirect('/admin/projects');

        $this->assertDatabaseHas('projects', ['slug' => 'new-system']);
        $this->assertSame(['Laravel', 'React'], Project::firstWhere('slug', 'new-system')->stack);
    }

    public function test_seeding_twice_does_not_duplicate_or_reset_projects(): void
    {
        $this->seed();
        Project::first()->update(['summary' => 'Edited by admin']);
        $this->seed();

        $this->assertSame(9, Project::count());
        $this->assertDatabaseHas('projects', ['summary' => 'Edited by admin']);
        $this->assertSame(1, User::count());
    }

    public function test_admin_can_upload_a_screenshot(): void
    {
        Storage::fake('public');
        $this->actingAs(User::factory()->create());

        $this->post('/admin/projects', [
            'title' => 'With Image',
            'type' => 'Work',
            'summary' => 'Has a screenshot',
            'color' => '#123456',
            'image' => UploadedFile::fake()->image('shot.png'),
        ])->assertRedirect('/admin/projects');

        $project = Project::firstWhere('slug', 'with-image');
        $this->assertNotNull($project->image);
        Storage::disk('public')->assertExists('projects/'.basename($project->image));
    }

    public function test_registration_is_disabled(): void
    {
        $this->get('/register')->assertNotFound();
    }

    public function test_missing_page_uses_the_branded_error_page(): void
    {
        $this->get('/no-such-page')
            ->assertNotFound()
            ->assertSee('Page not found')
            ->assertSee('Back to home');
    }
}
