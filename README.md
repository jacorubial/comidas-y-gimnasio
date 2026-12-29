# Comidas y gimnasio

App para el celular con dos secciones: recetas con calorías y macros por porción, y gimnasio con ejercicios por músculo, rutinas, entrenamiento cronometrado e historial. Se instala y funciona sin internet.

Los datos (rutinas, historial, favoritas) quedan en el navegador de cada dispositivo.

- `js/comidas.js`: alimentos y recetas. Los valores se calculan por ingrediente.
- `herramientas/ejercicios.txt`: ejercicios. Después de tocarlos, correr `herramientas/armar.py`.
- `js/app.js`: pantallas. `js/datos.js`: guardado.
- `sw.js`: uso sin internet. Subir `VERSION` (y el número en `js/app.js`) en cada cambio y sumar ahí los archivos nuevos.

Fotos y figuras: ver `LICENCIAS.txt` y `js/creditos.js`.
