---
draft: false
title: "Bash y shell en Linux: qué son y diferencias"
snippet: "Qué es Bash en Linux, qué es una shell, en qué se diferencian Bash, sh y zsh y qué significa #!/bin/bash. Comandos básicos, tuberías y scripts para servidores y DevOps."
image: {
    src: "/img/blog/linux-shell-bash-administracio-sistemes-devops.webp",
    alt: "Terminal Linux Bash y administración de sistemas"
}
publishDate: "2026-03-24 14:00"
category: "Sistemas y DevOps"
author: "Jaume Tur"
tags: [linux, bash, shell, sysadmin, devops, unix, terminal]
lang: "es"
canonicalUrl: "https://jaumetur.es/blog/linux-shell-bash-administracion-sistemas-devops/"
---

## ¿Qué son Linux y una shell?

**Linux** es una familia de sistemas operativos libres y de código abierto de tipo Unix, construidos en torno al **núcleo Linux** (*Linux kernel*). Es el sistema operativo dominante en el mundo de los servidores web, los superordenadores, la infraestructura en la nube, los contenedores (Docker, Kubernetes) y los dispositivos móviles (a través de Android).

Una **shell** (intérprete de órdenes) es la interfaz de texto que permite a los usuarios y a los programadores comunicarse directamente con el núcleo del sistema operativo mediante instrucciones de texto. El intérprete más extendido en las distribuciones GNU/Linux es **Bash** (*Bourne Again SHell*).

---

## ¿Qué es Bash en Linux?

**Bash** es un intérprete de órdenes y un lenguaje de scripting. Cuando abres una terminal en Linux y escribes `ls` o `cd`, normalmente es Bash quien lee la línea, la interpreta y le pide al núcleo que ejecute el programa. Con la misma sintaxis puedes guardar esas órdenes en un archivo (un *script*) y ejecutarlas de forma automática, con variables, condiciones (`if`), bucles (`for`, `while`) y funciones.

Su nombre es un juego de palabras: *Bourne Again SHell*, es decir, «la shell de Bourne, otra vez» (y «renacida»). Es la shell por defecto en la mayoría de distribuciones GNU/Linux, como Debian, Ubuntu o Fedora.

---

## Bash vs shell: ¿cuál es la diferencia?

«Shell» es el concepto general; **Bash es una shell concreta**. Todas las shells de Unix y Linux hacen lo mismo (interpretar órdenes), pero cada una añade su propia sintaxis y funciones:

| Shell | Qué es | Dónde la encontrarás |
| :--- | :--- | :--- |
| `sh` (Bourne Shell) | La shell original de Unix (1977) y el estándar POSIX que imitan las demás | Es el nombre del intérprete «mínimo»; en Debian y Ubuntu `/bin/sh` apunta a `dash` |
| `bash` | Shell de GNU compatible con `sh`, con historial, autocompletado y *arrays* | Por defecto en la mayoría de distribuciones Linux |
| `zsh` | Shell moderna con autocompletado avanzado y temas | Por defecto en macOS desde 2019; popular entre desarrolladores |
| `dash` | Shell muy ligera y rápida, solo con lo estándar | Arranque del sistema y scripts del sistema en Debian/Ubuntu |

En resumen: todo Bash es una shell, pero no toda shell es Bash. Un script escrito con funciones propias de Bash puede fallar si se ejecuta con `sh`.

---

## Qué significa `#!/bin/bash` (el shebang)

La primera línea de un script indica qué intérprete debe ejecutarlo. Se llama *shebang* y empieza por `#!`:

```bash
#!/bin/bash          # ruta fija al intérprete Bash
#!/usr/bin/env bash  # lo busca en el PATH (más portable)
```

Para ejecutarlo hay que darle permiso: `chmod +x script.sh` y después `./script.sh`. Para saber qué shell usas ahora mismo, escribe `echo $SHELL`; `cat /etc/shells` lista las instaladas y `chsh -s /bin/zsh` cambia la tuya.

---

## ¿Cuándo y quién los creó?

* **El núcleo Linux:** Publicado el **17 de septiembre de 1991** por el estudiante finlandés **Linus Torvalds** como proyecto personal en la Universidad de Helsinki. Combinado con las utilidades del proyecto GNU (iniciado por Richard Stallman en 1983), dio lugar al sistema completo conocido como GNU/Linux.
* **Shell Bash:** Desarrollada en **1989** por **Brian Fox** para el Proyecto GNU como reemplazo de código libre de la *Bourne Shell* original (`sh`, creada por Stephen Bourne en 1977).

---

## ¿Para qué se utiliza?

La administración de sistemas Linux y el dominio de la línea de comandos (CLI) son competencias esenciales para cualquier ingeniero de software:

1. **Gestión de servidores de producción:** Conexión remota y segura mediante SSH para monitorizar recursos, gestionar servicios del sistema (con `systemd`), configurar cortafuegos (`ufw`, `iptables`) y gestionar certificados SSL/TLS.
2. **Automatización de tareas:** Creación de scripts en Bash para copias de seguridad periódicas (mediante `cron`), rotación de registros de logs y mantenimiento de archivos.
3. **Pipelines de CI/CD:** Las máquinas virtuales que ejecutan nuestras pruebas y despliegan código en plataformas como GitHub Actions son servidores Ubuntu Linux que se orquestan íntegramente mediante comandos de terminal.
4. **Manipulación masiva de datos y texto:** Herramientas clásicas de procesamiento de flujos como `grep`, `sed`, `awk`, `cut`, `sort` y `uniq`.

---

## La filosofía Unix y las tuberías (pipes)

Uno de los principios más elegantes de Linux es la **filosofía Unix**:
> «Escribe programas que hagan una sola cosa y la hagan muy bien. Escribe programas que colaboren entre sí. Escribe programas que gestionen flujos de texto, porque el texto es la interfaz universal».

Este principio se materializa con el operador de tubería (`|`), que redirige la salida estándar (*stdout*) de un programa a la entrada estándar (*stdin*) del siguiente:

```bash
#!/usr/bin/env bash
# Ejemplo de script Bash para auditar registros de acceso de un servidor Nginx
# Detecta las 5 direcciones IP con más peticiones que han generado errores HTTP 500

LOG_FILE="/var/log/nginx/access.log"

echo "Auditoria de peticions fallides (HTTP 500):"
awk '$9 == 500 {print $1}' "$LOG_FILE" | sort | uniq -c | sort -nr | head -n 5
```

---

## Comandos bash básicos para desarrolladores

| Comando | Función principal | Ejemplo de uso |
| :--- | :--- | :--- |
| `ls` / `cd` / `pwd` | Listar archivos, cambiar de carpeta y ver la ruta actual | `cd /var/log && ls -la` |
| `cat` / `less` / `tail` | Leer archivos y seguir logs en directo | `tail -f /var/log/nginx/error.log` |
| `curl` / `wget` | Descargar archivos y realizar peticiones HTTP directas | `curl -I https://jaumetur.es` |
| `ps` / `top` / `htop` | Monitorización de procesos en tiempo real y uso de memoria/CPU | `htop` |
| `grep` | Búsqueda de patrones de texto con expresiones regulares | `grep -rn "API_URL" src/` |
| `chmod` / `chown` | Gestión de permisos de lectura/escritura/ejecución y propietarios | `chmod +x deploy.sh` |
| `journalctl` | Lectura y diagnóstico de logs del sistema `systemd` | `journalctl -u nginx -f` |

---

## Nuestro uso en ingeniería

En nuestro flujo diario de desarrollo, Linux es tanto el entorno de despliegue de nuestros servidores como el motor sobre el que se ejecutan los contenedores y las automatizaciones de despliegue continuo.
