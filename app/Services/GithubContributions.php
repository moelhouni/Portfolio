<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Throwable;

/**
 * Daily contribution counts for the last year, from GitHub's GraphQL API.
 * Cached for a few hours so the home page doesn't call GitHub on every visit.
 */
class GithubContributions
{
    private const QUERY = <<<'GRAPHQL'
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                weeks { contributionDays { date contributionCount } }
              }
            }
          }
        }
        GRAPHQL;

    /**
     * @return list<array{date: string, count: int}>|null null when there is no token or GitHub fails
     */
    public function get(): ?array
    {
        $token = config('services.github.token');
        $login = config('services.github.username');

        if (! $token || ! $login) {
            return null;
        }

        return Cache::remember("github-contributions:{$login}", now()->addHours(6), function () use ($token, $login) {
            try {
                $weeks = Http::withToken($token)
                    ->timeout(8)
                    ->post('https://api.github.com/graphql', [
                        'query' => self::QUERY,
                        'variables' => ['login' => $login],
                    ])
                    ->throw()
                    ->json('data.user.contributionsCollection.contributionCalendar.weeks');
            } catch (Throwable $e) {
                report($e);

                return null;
            }

            if (! is_array($weeks)) {
                return null;
            }

            $days = [];
            foreach ($weeks as $week) {
                foreach ($week['contributionDays'] ?? [] as $day) {
                    $days[] = ['date' => (string) $day['date'], 'count' => (int) $day['contributionCount']];
                }
            }

            return $days ?: null;
        });
    }
}
