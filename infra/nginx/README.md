# nginx de jaumetur.es

`jaumetur.es.conf` es la configuración de la VM con el 404 real. El despliegue automático no la toca.

Orden: primero desplegar la web (la página 404 en inglés debe existir) y después, en la VM:

```bash
sudo cp /etc/nginx/sites-enabled/jaumetur.es /root/nginx-backups/jaumetur.es.$(date +%F)
sudo cp jaumetur.es.conf /etc/nginx/sites-enabled/jaumetur.es
sudo nginx -t && sudo systemctl reload nginx
```

Comprobar: `curl -I https://jaumetur.es/no-existe` → 404; `/avisa/cualquier-ruta` y `/trania/cualquier-ruta` → 200.
La copia de seguridad nunca va dentro de `sites-enabled`.
