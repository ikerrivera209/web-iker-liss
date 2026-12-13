# Login privado con PHP (Iker & Liss)

La página principal ahora es `index.php` y está protegida por sesión de PHP (`auth.php`). Quien intente entrar sin iniciar sesión será redirigido automáticamente a `login.php`.

## 1. Cambiar sus contraseñas (importante)
Abre `auth-config.php` y cambia las contraseñas iniciales de `iker` y `liss` por las que ustedes quieran:
```php
return [
    'iker' => [
        'name' => 'Iker',
        'password' => 'TU_CONTRASEÑA_AQUI',
    ],
    'liss' => [
        'name' => 'Liss',
        'password' => 'SU_CONTRASEÑA_AQUI',
    ],
];
```
*(También soporta `'password_hash' => '...'` generado con `password_hash()` de PHP si prefieren guardar solo el hash).*

## 2. Cómo probarlo o subirlo
- **En tu PC (local):** necesitas un servidor PHP como **XAMPP** o **Laragon** (copia toda la carpeta dentro de `htdocs` / `www` y abre `http://localhost/WEB%20IKER%20Y%20LISS/`). No funcionará abriendo `index.php` como archivo doble clic porque el navegador no ejecuta PHP sin servidor.
- **En internet:** súbelo a cualquier hosting compatible con PHP (Hostinger, InfinityFree, cPanel, VPS, etc.). El archivo `.htaccess` configura `index.php` como inicio y bloquea el acceso directo a `auth-config.php`, `auth.php` y los archivos `.sql` / `.md`.

## 3. Cómo funciona con Cartas
- Si entra **Iker**, la sección **Nuestras cartas** fija automáticamente la sesión en **Iker** (solo envía como Iker y ve las cartas nuevas dirigidas a Iker).
- Si entra **Liss**, fija automáticamente la sesión en **Liss**.
- En la barra superior aparece el botón **Salir** (`logout.php`) para cerrar sesión.
