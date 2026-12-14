@"
FROM php:8.2-apache
COPY . /var/www/html/
RUN chown -R www-data:www-data /var/www/html
EXPOSE 80
"@ | Set-Content -Path Dockerfile -Encoding ASCII