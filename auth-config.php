<?php
if (basename($_SERVER['PHP_SELF'] ?? '') === basename(__FILE__)) {
    http_response_code(403);
    exit('Acceso denegado.');
}

/* =====================================================
   USUARIOS AUTORIZADOS (solo ustedes dos)
   Cambia las contraseñas antes de subir la página.
   Puedes usar 'password' en texto o 'password_hash'
   generado con password_hash('tu_clave', PASSWORD_DEFAULT).
===================================================== */
return [
    'iker' => [
        'name' => 'Iker',
        'password' => 'iker2026',
        // 'password_hash' => '',
    ],
    'liss' => [
        'name' => 'Liss',
        'password' => 'liss2026',
        // 'password_hash' => '',
    ],
];
