<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>@yield('code') · DETCHH</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Unbounded:wght@800&display=swap">
    {{-- styles live here on purpose: the page must look right even when the app's assets fail --}}
    <style>
        * { box-sizing: border-box; }
        html, body { height: 100%; margin: 0; }
        body {
            display: grid;
            place-items: center;
            padding: 24px;
            background: #0b0505;
            color: #f6e7e7;
            font-family: 'Geist', system-ui, sans-serif;
            overflow: hidden;
        }
        .glow {
            position: fixed;
            inset: -20%;
            background:
                radial-gradient(40% 40% at 30% 30%, rgba(138, 3, 3, 0.45), transparent 70%),
                radial-gradient(35% 35% at 75% 70%, rgba(90, 5, 5, 0.5), transparent 70%);
            animation: drift 14s ease-in-out infinite alternate;
            pointer-events: none;
        }
        @keyframes drift { to { transform: translate(4%, -3%) scale(1.05); } }
        main {
            position: relative;
            max-width: 620px;
            text-align: center;
        }
        .mark { width: 44px; height: 44px; color: #c1121f; }
        .code {
            margin: 18px 0 0;
            font-family: 'Unbounded', 'Geist', sans-serif;
            font-weight: 800;
            font-size: clamp(96px, 22vw, 200px);
            line-height: 0.9;
            letter-spacing: -0.05em;
            background: linear-gradient(120deg, #d0202c 0%, #a50a14 45%, #7a0606 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        h1 {
            margin: 22px 0 10px;
            font-size: clamp(24px, 4vw, 34px);
            font-weight: 400;
            letter-spacing: -0.02em;
        }
        p {
            margin: 0 auto;
            max-width: 440px;
            color: rgba(246, 231, 231, 0.62);
            font-size: 16px;
            line-height: 1.6;
        }
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-top: 34px;
            padding: 14px 26px;
            border-radius: 99px;
            background: linear-gradient(135deg, #2e0303 0%, #5a0505 55%, #8a0303 100%);
            color: #fff;
            font-weight: 600;
            text-decoration: none;
            box-shadow: 0 14px 34px -14px rgba(138, 3, 3, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.18);
            transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .btn:hover { transform: translateY(-2px); }
        @media (prefers-reduced-motion: reduce) { .glow { animation: none; } }
    </style>
</head>
<body>
    <div class="glow" aria-hidden="true"></div>
    <main>
        <svg class="mark" viewBox="0 0 100 100" fill="currentColor" aria-label="DETCHO">
            <path d="M14 12 H52 L40 30 H2 Z"/>
            <path d="M44 12 H58 C78 12 92 28 92 50 C92 72 78 88 58 88 H20 L32 70 H56 C67 70 74 61 74 50 C74 41 70 35 63 32 Z"/>
            <path d="M30 38 H48 L26 70 H8 Z"/>
        </svg>
        <div class="code">@yield('code')</div>
        <h1>@yield('title')</h1>
        <p>@yield('message')</p>
        <a class="btn" href="{{ url('/') }}">Back to home <span aria-hidden="true">→</span></a>
    </main>
</body>
</html>
