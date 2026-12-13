<?php

namespace Tests\Feature;

use App\Services\GithubContributions;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class GithubContributionsTest extends TestCase
{
    public function test_it_returns_nothing_without_a_token(): void
    {
        config(['services.github.token' => null]);
        Http::fake();

        $this->assertNull(app(GithubContributions::class)->get());
        Http::assertNothingSent();
    }

    public function test_it_flattens_the_calendar_into_days(): void
    {
        config(['services.github.token' => 'test-token', 'services.github.username' => 'someone']);
        Http::fake(['api.github.com/*' => Http::response(['data' => ['user' => ['contributionsCollection' => ['contributionCalendar' => ['weeks' => [
            ['contributionDays' => [
                ['date' => '2026-12-06', 'contributionCount' => 0],
                ['date' => '2026-12-07', 'contributionCount' => 5],
            ]],
        ]]]]]])]);

        $this->assertSame([
            ['date' => '2026-12-06', 'count' => 0],
            ['date' => '2026-12-07', 'count' => 5],
        ], app(GithubContributions::class)->get());
    }

    public function test_a_github_error_does_not_break_the_page(): void
    {
        config(['services.github.token' => 'test-token']);
        Http::fake(['api.github.com/*' => Http::response('nope', 500)]);

        $this->assertNull(app(GithubContributions::class)->get());
    }
}
