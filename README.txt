FITPLAN - DEMOSTRACIÓN WEB
==========================

Esta carpeta contiene una primera demostración visual de FitPlan. Está hecha
con HTML, CSS y JavaScript, con una estructura sencilla para poder entenderla
y modificarla en 2.º DAW.

CÓMO ABRIRLA EN TU ORDENADOR
---------------------------
1. Descomprime la carpeta FitPlan_Web_Demo.
2. Entra en ella.
3. Abre el archivo index.html con Chrome, Edge o Firefox.

No necesitas instalar XAMPP ni crear una base de datos para ver esta demo.

CÓMO PONER TU ENLACE DE GITHUB EN LA PÁGINA
------------------------------------------
1. Abre la carpeta js.
2. Edita el archivo app.js con Visual Studio Code.
3. Busca la primera línea:
   const URL_REPOSITORIO = "https://github.com/TU-USUARIO/FitPlan";
4. Sustituye la dirección por la URL REAL de tu repositorio.
5. Guarda el archivo.

CÓMO SUBIR ESTA DEMO A GITHUB
-----------------------------
1. Entra en tu repositorio de FitPlan en GitHub.
2. Sube el archivo index.html y las carpetas css y js, manteniendo esa
   estructura. Puedes hacerlo desde la opción Add file / Upload files.
3. Escribe un mensaje sencillo, por ejemplo: "Primera demo visual de FitPlan".
4. Confirma los cambios con Commit changes.

Si quieres obtener también un enlace para abrir la demo como página web:
1. En el repositorio, entra en Settings y después en Pages.
2. Selecciona la publicación desde la rama principal (normalmente main) y
   la carpeta raíz (/(root)), si has puesto index.html en la raíz.
3. Guarda los cambios. GitHub mostrará la dirección pública de la página
   cuando termine de publicarla.

IMPORTANTE: GitHub Pages sirve páginas estáticas. Esta demostración funciona
con HTML, CSS y JavaScript, pero no ejecuta PHP ni conecta con MySQL. Para la
versión completa de FitPlan necesitaremos un servidor compatible con PHP y
MySQL. Si tu repositorio ya tiene otro index.html, no lo sobrescribas sin
revisarlo: puedes guardar esta demo en una carpeta llamada demo y configurar
la publicación desde esa carpeta si la plataforma lo permite.

QUÉ FUNCIONA EN ESTA DEMO
-------------------------
- Cambiar entre Inicio, Mis rutinas, Entrenamientos y Mi progreso.
- Abrir el formulario para crear una rutina.
- Añadir una rutina a la pantalla.
- Abrir el formulario para registrar un entrenamiento.
- Añadir una sesión al historial y actualizar los contadores.
- Acceder al repositorio cuando hayas añadido tu URL real.

QUÉ ES TODAVÍA UNA SIMULACIÓN
----------------------------
- Las cifras, rutinas y sesiones que aparecen al abrir la página son datos
  de ejemplo.
- Las rutinas y sesiones que añadas solo se mantienen mientras la página
  está abierta. No se guardan en una base de datos.
- No hay todavía registro real de usuarios, inicio de sesión ni contraseñas.
- No hay conexión con PHP y MySQL.

TECNOLOGÍAS DE ESTA DEMO
------------------------
- HTML5: estructura de la página.
- CSS3: diseño adaptable a ordenador y móvil.
- JavaScript: navegación, formularios y cambios en pantalla.

La versión completa de FitPlan está planteada para incorporar PHP y MySQL.
