# CarriVoz

Vista pública de demostración del supermercado CarriVoz.

## Abrir localmente

Abrí `index.html` con Chrome o Edge y conservá las carpetas `fotos` y `rubros`.

## Publicar la vista en GitHub Pages

1. Subí el contenido de esta carpeta a la raíz del repositorio.
2. En GitHub, abrí Settings → Pages.
3. En Build and deployment, elegí Deploy from a branch.
4. Seleccioná la rama publicada y la carpeta / (root), y guardá.
5. GitHub mostrará el enlace cuando termine la publicación.

## Alcance

Esta versión es una demostración estática. El perfil y los pedidos se guardan
en el navegador. No hay inicio de sesión compartido, permisos de administrador,
pagos ni envío real de pedidos. Gestión no se incluye en esta carpeta.
La voz depende del navegador y sus permisos. Los mapas requieren Internet.

Las fotografías son ilustrativas. Los créditos figuran al pie de la página.

## Rubros y entregas

Los rubros muestran ilustraciones de productos al pasar el mouse o al tocar
una tarjeta en el celular. Las ilustraciones se encuentran en
`rubros/illustrations`.

En **Entregas** se puede marcar una salida y hasta ocho paradas en el mapa de
Nogoyá y sus alrededores. El cálculo considera el orden de ingreso de los
pedidos, la distancia y el consumo indicado. Al calcular se consultan los
servicios públicos de FOSSGIS. Si no están disponibles, se muestran estimaciones
sin calles. Las coordenadas se envían al servicio al solicitar el cálculo.
La demo no recibe ubicaciones de repartidores ni pedidos de otros dispositivos.
