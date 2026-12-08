# Práctica 8: Evidencia de CI/CD y observabilidad

## Aplicación pública

URL HTTPS prevista de GitHub Pages: <https://johanm27.github.io/practica-1/> (confirmar al terminar el primer despliegue).

La calculadora permite agregar productos, indicar precio y cantidad, elegir
cliente regular o premium y consultar subtotal, descuento, impuesto y total.
También puede instalarse como aplicación web y conserva los archivos estáticos
para uso sin conexión después de la primera visita.

## Pipeline

Workflow: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).

- En cada `pull_request` hacia `main` y en push a `main` o
  `feature/practica-8`, instala Node.js 20, ejecuta las pruebas de la Práctica 5,
  prueba las reglas de cálculo de la app web y revisa la sintaxis de los scripts.
- Después de un push a `main`, solo si el job de validación queda verde, publica
  `practica-8/` en GitHub Pages mediante el entorno `github-pages`.
- El estado de disponibilidad se observa en el indicador de conexión de la app;
  el historial y los logs del pipeline quedan en GitHub Actions.

## Run de GitHub Actions

Ejecuciones del workflow: <https://github.com/JohanM27/practica-1/actions/workflows/ci.yml>.

La captura del primer run verde se agregará aquí después de que GitHub ejecute
el workflow en la rama publicada.
