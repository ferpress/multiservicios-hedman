# Mejora comercial del sitio estático

## Objetivo

Reconstruir visual y funcionalmente el sitio público actual sin cambiar su
arquitectura de HTML, CSS y JavaScript ni depender de un framework.

## Contenido

- Las líneas principales son ventanas, puertas de aluminio y vidrio, puertas y
  divisiones de baño, muebles de cocina y herrería/soldadura.
- Muebles personalizados y mantenimiento siguen visibles en la página de
  servicios.
- Las afirmaciones comerciales no pueden exceder los datos verificados. Se
  conserva únicamente "15+ años de experiencia".
- Las imágenes de proyectos deben corresponder a trabajos reales existentes en
  el repositorio.

## Inicio

- Presentar las cinco líneas principales con igual peso visual.
- Mantener intactos la cabecera y el hero existentes.
- Desde “Soluciones para cada espacio”, seguir la composición de las capturas
  `Plantillas Web/Inicio/`, con tarjetas fotográficas y una galería de proyectos.
- Identificar claramente las imágenes de plantilla como referencias y separar
  estas de las fotografías reales entregadas para proyectos.
- Usar el logo original y únicamente datos comerciales confirmados en el pie.
- Añadir preguntas frecuentes basadas en el funcionamiento real del cotizador.
- Mantener navegación por teclado, semántica y la acción principal de
  cotización.

## Cotización

- No preseleccionar una categoría ni mostrar medidas ficticias como si fueran
  datos del usuario.
- Permitir iniciar el formulario desde una categoría mediante `?servicio=`.
- Mantener el resumen técnico en vivo sin mostrar precios.
- Deshabilitar las acciones mientras hay una solicitud en proceso y presentar
  estados accesibles.
- Evitar acciones duplicadas durante el procesamiento inmediato en el cliente.

## Navegación e imágenes

- Mantener una cabecera breve con Inicio, Servicios, Proyectos, Nosotros y
  Contacto. Las líneas de servicio se agrupan en un desplegable accesible que
  funciona con teclado y no abre pestañas nuevas.
- Usar las imágenes fotográficas de las plantillas como referencias visuales,
  con un aviso visible de que no representan proyectos de Hedman. No copiar
  capturas completas con teléfonos, reseñas, métricas o cobertura ficticios.
- La galería de Proyectos usa exclusivamente imágenes suministradas en
  `Proyectos reales/imagenes/`. Las imágenes HEIC se publican como copias JPEG
  optimizadas; los originales no se alteran.
- Mantener las fotos de plantilla y las fotos de proyectos en secciones
  independientes y con textos alternativos descriptivos.

## Plan de implementación y aceptación

1. Inventariar las nueve capturas de plantillas y todas las fotografías de
   proyectos, distinguiendo imágenes completas, miniaturas y formatos no
   compatibles con navegadores.
2. Crear copias optimizadas para web sin modificar originales; presentar cada
   referencia de plantilla con su aviso y dejar las fotos reales en Proyectos.
3. Agrupar Servicios en un menú desplegable accesible y corregir textos,
   etiquetas, contraste y elementos visuales inconsistentes.
4. Verificar que todas las imágenes enlazadas cargan, que cada foto real
   aparece en la galería correcta, que el menú funciona con teclado y en móvil,
   y ejecutar las comprobaciones del proyecto.
