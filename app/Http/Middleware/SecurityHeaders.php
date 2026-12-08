<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $csp = (bool) config('security.csp');

        if ($csp) {
            // every script tag Vite prints gets this nonce; the blade layout adds it to its own inline script
            Vite::useCspNonce();
        }

        $response = $next($request);

        $headers = $response->headers;
        $headers->set('X-Frame-Options', 'DENY');
        $headers->set('X-Content-Type-Options', 'nosniff');
        $headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');

        if ($request->isSecure() && app()->isProduction()) {
            $headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        if ($csp) {
            $headers->set('Content-Security-Policy', $this->policy());
        }

        return $response;
    }

    private function policy(): string
    {
        $nonce = Vite::cspNonce();
        $dev = Vite::isRunningHot() ? $this->devServer() : [];

        $rules = [
            'default-src' => ["'self'"],
            'script-src' => ["'self'", "'nonce-{$nonce}'", ...$dev],
            // GSAP and React set inline styles while animating
            'style-src' => ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', ...$dev],
            'font-src' => ["'self'", 'data:', 'https://fonts.gstatic.com', ...$dev],
            // project screenshots can live on S3 or another https disk
            'img-src' => ["'self'", 'data:', 'blob:', 'https:'],
            'connect-src' => ["'self'", ...$dev, ...array_map(fn ($url) => str_replace('http', 'ws', $url), $dev)],
            'frame-ancestors' => ["'none'"],
            'base-uri' => ["'self'"],
            'form-action' => ["'self'"],
            'object-src' => ["'none'"],
        ];

        return collect($rules)
            ->map(fn (array $sources, string $directive) => $directive.' '.implode(' ', $sources))
            ->implode('; ');
    }

    /**
     * The Vite dev server, so the policy can be tried locally with `npm run dev`.
     *
     * @return list<string>
     */
    private function devServer(): array
    {
        $hot = rtrim((string) @file_get_contents(public_path('hot')));

        return $hot === '' ? [] : [$hot];
    }
}
