<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SecurityHeadersTest extends TestCase
{
    use RefreshDatabase;

    public function test_pages_send_the_basic_security_headers(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    public function test_content_security_policy_uses_a_nonce_when_enabled(): void
    {
        config(['security.csp' => true]);

        $response = $this->get('/')->assertOk();
        $policy = $response->headers->get('Content-Security-Policy');

        $this->assertStringContainsString("frame-ancestors 'none'", $policy);
        $this->assertMatchesRegularExpression("/script-src 'self' 'nonce-([^']+)'/", $policy);

        preg_match("/'nonce-([^']+)'/", $policy, $match);
        $response->assertSee('nonce="'.$match[1].'"', false);
    }

    public function test_content_security_policy_is_off_when_disabled(): void
    {
        config(['security.csp' => false]);

        $this->get('/')->assertHeaderMissing('Content-Security-Policy');
    }
}
