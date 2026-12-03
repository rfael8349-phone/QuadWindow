# QuadWindow

PWA móvil para organizar cuatro paneles internos, notas, accesos rápidos y una lista local de tareas.

## Publicar en GitHub Pages
1. En el repositorio, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/(root)`.
4. Guarda y espera a que GitHub publique el sitio.

## Instalar en iPhone
Abre la URL de GitHub Pages en Safari → Compartir → Añadir a pantalla de inicio.

## Alcance real en iOS
- Los paneles son internos a QuadWindow; iOS no permite incrustar aplicaciones nativas arbitrarias como ventanas flotantes dentro de una PWA.
- No se puede controlar el descargador interno de un juego, silenciar otras apps ni garantizar tareas de otras apps en segundo plano.
- El gestor de tareas registra elementos añadidos por el usuario; no detecta automáticamente descargas ajenas.
- Safari y algunos sitios bloquean la inserción en marcos. Los accesos rápidos abren el sitio o aplicación correspondiente.
- Los datos de notas y tareas se guardan en el almacenamiento local del navegador.

## Arquitectura
La V1 mantiene separadas interfaz, estilos, lógica y manifiesto PWA. La lógica de dominio podrá extraerse a módulos compartidos si se desarrolla un cliente nativo Swift en una fase posterior.

Camera Studio es un proyecto independiente y no forma parte de QuadWindow.