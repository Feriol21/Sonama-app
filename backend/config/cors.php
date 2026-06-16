<?php

return [

    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    // api/* = toutes les routes API
    // sanctum/csrf-cookie = pour Sanctum

    'allowed_methods' => ['*'],
    // * = toutes les méthodes HTTP
    // GET, POST, PUT, DELETE, etc.

    'allowed_origins' => ['http://localhost:3000'],
    // On autorise uniquement React
    // qui tourne sur le port 3000

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],
    // * = tous les headers autorisés

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,
    // true = autorise l'envoi
    //        des cookies et tokens
];
