<?php

return [

    // Content-Security-Policy header. On in production by default; set CSP_ENABLED=true to try it locally.
    'csp' => env('CSP_ENABLED', env('APP_ENV') === 'production'),

];
