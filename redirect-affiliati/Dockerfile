# Pagina di reindirizzamento TradeTracker (corsi.mariobruzzese.it).
# index.php è il file ufficiale di TradeTracker: l'unica modifica è $domainName.
FROM php:8.3-apache
COPY index.php /var/www/html/index.php
# Render passa la porta in $PORT: Apache la usa al posto della 80.
RUN sed -i 's/Listen 80/Listen ${PORT}/' /etc/apache2/ports.conf \
 && sed -i 's/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/' /etc/apache2/sites-available/000-default.conf
ENV PORT=10000
EXPOSE 10000
