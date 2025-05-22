# Prueba Técnica: Aplicación Fullstack con Next.js

## Objetivo del Reto

El objetivo de esta prueba técnica es evaluar tus habilidades en el desarrollo de aplicaciones web fullstack, utilizando Next.js como framework principal. Deberás construir una aplicación que demuestre tu dominio de React, hooks, CSS, y la integración con servicios externos.

## Requisitos de la Aplicación

La aplicación a desarrollar debe cumplir con las siguientes funcionalidades:

1.  **Arquitectura Fullstack con Next.js:**
    * La aplicación debe ser desarrollada utilizando Next.js, aprovechando sus capacidades tanto en el frontend como en el backend (si se decide implementar una API REST).

2.  **Página de Autenticación (Login):**
    * La aplicación debe presentar una página de login.
    * La autenticación de usuarios debe realizarse utilizando un servicio de **Single Sign-On (SSO)**. Se recomienda encarecidamente el uso de **Firebase Authentication** por su facilidad de integración y robustez, pero eres libre de elegir otro servicio SSO si lo prefieres (ej. Auth0, Google OAuth).
    * Tras una autenticación exitosa, el usuario debe ser redirigido al dashboard principal.

3.  **Dashboard con Gráficos Estadísticos:**
    * Una vez autenticado, el usuario debe acceder a un dashboard.
    * Este dashboard debe mostrar **gráficos estadísticos**. La elección del tipo de gráfico (barras, torta, líneas, etc.) queda a tu criterio, siempre y cuando representen datos de manera clara.
    * Los datos para las gráficas pueden ser simulados o, preferentemente, obtenidos de una fuente de datos (ver punto 4 y sección de "Aspectos Adicionales").

4.  **Tabla de Datos Estadísticos Paginada:**
    * Debajo o junto a los gráficos, debe presentarse una tabla que liste los datos estadísticos utilizados para generar las gráficas.
    * **Crucial:** Los datos de la tabla deben ser **paginados desde el servicio de origen**. Esto implica que la API o el servicio de datos debe devolver un subconjunto de datos por cada solicitud de página.
    * Puedes utilizar el archivo de ejemplo `statisticalData.json` (incluido en este repositorio) como la fuente de datos para la tabla y las gráficas.
    * La tabla debe mostrar la información de manera clara y organizada.

5.  **Ordenamiento de Registros en la Tabla:**
    * La tabla debe permitir el ordenamiento de los registros por al menos una columna.
    * **Columnas Ordenables Sugeridas (basadas en `statisticalData.json`):**
        * `nombreDato` (ordenamiento alfabético A-Z / Z-A)
        * `valor` (ordenamiento numérico ascendente / descendente)
        * `fecha` (ordenamiento cronológico ascendente / descendente)
    * Define claramente en tu `README.md` qué columnas son ordenables y cuáles no, y justifica tu elección si es necesario.

6.  **Estilado y Dominio de Tecnologías Base:**
    * **Frameworks CSS:** Se permite el uso de frameworks CSS como Tailwind CSS o similares para agilizar el desarrollo de estilos.
    * **Valoración:** Se valorará positivamente el menor uso posible de frameworks de componentes prediseñados (ej. Material-UI, Ant Design). Esto tiene como objetivo permitirnos observar tu dominio en la creación de interfaces directamente con **HTML, React, Hooks, manejo de Eventos y CSS** puro. Demostrar tu capacidad para construir componentes desde cero es fundamental.

7.  **Interfaz Gráfica y Diseño Responsive:**
    * La interfaz gráfica es de **libre imaginación y creatividad**. Diseña una experiencia de usuario agradable y funcional.
    * La aplicación debe ser **totalmente responsive**, adaptándose correctamente a diferentes tamaños de pantalla (móvil, tablet, escritorio).

8.  **Buenas Prácticas y Componentización:**
    * Se valorará el uso de **buenas prácticas de desarrollo**, tales como:
        * **Componentización:** Descomposición de la interfaz en componentes reutilizables y bien definidos.
        * Organización de código: Estructura de directorios clara y lógica.
        * Nomenclatura coherente.
        * Manejo de estados eficiente (uso adecuado de React Hooks).
        * Manejo de errores.
        * Separación de responsabilidades.
        * Documentación interna del código (comentarios).

## Aspectos Adicionales (Valorados Positivamente, No Limitativos)

* **API REST Propia:** Si el desarrollador decide implementar una **API REST propia** (utilizando las capacidades de API Routes de Next.js o un backend separado) para proveer los datos estadísticos y gestionar la paginación y ordenamiento, será valorado muy positivamente. Esto demuestra un conocimiento más profundo del desarrollo fullstack. Si no se implementa una API propia, los datos pueden ser simulados en el cliente o consumidos de un servicio público, siempre y cuando se respete el requisito de paginación desde el origen.

## Entregables

El entregable de esta prueba técnica consiste en:

1.  **Pull Request (PR):** Deberás realizar un Pull Request a este mismo repositorio (el que contiene el enunciado del reto) con tu solución. Asegúrate de que tu PR contenga el código completo de la aplicación.
2.  **`README.md`:** Un archivo `README.md` ubicado en la raíz de tu proyecto, que contenga la siguiente información:
    * **Descripción de la Solución Propuesta:** Un resumen de cómo abordaste el reto, las decisiones de diseño, las tecnologías utilizadas y cualquier consideración relevante.
    * **Instrucciones de Ejecución:** Pasos claros y concisos para levantar y ejecutar tu aplicación localmente. Incluye cualquier dependencia o configuración necesaria.
    * **Justificación de Elecciones:** Si tomaste decisiones particulares sobre bibliotecas, patrones o estructuras, explica brevemente el porqué.
    * **Columnas Ordenables:** Detalla qué columnas de la tabla son ordenables y por qué.
3.  **Docker Hub (Valorado Positivamente, No Limitativo):**
    * Se valorará positivamente si compartes un repositorio en Docker Hub con la imagen compilada de tu aplicación. Esto permitirá que la aplicación pueda ser fácilmente desplegada y probada mediante un `docker pull` y `docker run`. Incluye las instrucciones para esto en tu `README.md`.

