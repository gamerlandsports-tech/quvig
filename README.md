# QUVIG

Prototipo de gestión para quioscos y almacenes. Requiere Node.js 18 o posterior.

## Iniciar

Desde esta carpeta, ejecutá:

    node server.cjs

Abrí http://127.0.0.1:3010 en el navegador. El inicio muestra el módulo Clientes.

## Vistas

- Dueño: http://127.0.0.1:3010/#admin. Administra productos, precios, cajas, cajeros y seguimiento diario; puede pasar al modo Cajero con un botón.
- Cajero: http://127.0.0.1:3010/#cajero. Inicia sesión con usuario y PIN creados por el dueño. Al cerrar turno se guardan las horas de entrada y salida.
- Clientes: http://127.0.0.1:3010/#catalogo. Catálogo público con voz, escáner, búsqueda, ofertas, carruseles y pedidos.

Para probar desde un teléfono en la misma red Wi-Fi, iniciá el servidor escuchando en la red local:

```powershell
$env:HOST="0.0.0.0"
$env:PORT="3010"
node server.cjs
```

Después abrí en el teléfono la dirección LAN de la notebook con el puerto 3010. Windows Firewall debe permitir TCP 3010 desde la subred local.

El lector USB que escribe como teclado puede ingresar un código y enviar Enter. Asociá el código al producto desde el administrador. La cámara y la entrada por voz dependen del navegador y sus permisos. La cámara requiere un contexto compatible, como localhost o HTTPS.

## Datos

La primera ejecución crea data/quvig.json con el catálogo inicial y sin ventas. Los precios iniciales provienen del catálogo de origen y deben revisarse antes de usarlos. Los cambios y las ventas se guardan en el servidor. Hacé copias de ese archivo. El stock vacío indica que no se controla la cantidad disponible. La forma de pago se registra como dato y no procesa cobros.

## Alcance

Esta versión es un prototipo local de un único servidor. Las vistas todavía no tienen cuentas ni permisos por empleado. Para uso real o acceso desde Internet hacen falta alojamiento, control de acceso y una base de datos adecuada para operación simultánea. El catálogo público remoto requiere publicar el servidor. No se modificó el repositorio de origen.

## Prueba automatizada

Ejecutá node test-quvig.cjs para probar el servidor con datos temporales.

## Escaneo en vivo

Al tocar Escanear cámara, QUVIG solicita permiso e inicia la lectura continua si el navegador permite acceder a la cámara. En ventas, retirás el código unos instantes para cargar otra unidad del mismo producto. Desde un celular, la dirección HTTP de la red local no habilita la cámara en vivo. Abrí la aplicación mediante HTTPS para utilizarla.

## Pantalla de vendedor

En Administración, ingresá el nombre en Ventas de empleados y abrí la pantalla de vendedor. La vista muestra Scanner, Voz, búsqueda y carrito con controles de cantidad. El nombre se registra con la venta. La vista simplifica la navegación, pero el nombre del enlace no verifica la identidad y la aplicación aún no restringe el acceso a otras vistas o datos.

## Productos por peso

En Productos, marcá Se vende por peso e ingresá el precio por kg. Al agregarlo en Ventas, escribí el peso indicado por la balanza en gramos, por ejemplo 750. QUVIG calcula el importe y descuenta ese peso del stock.


## Alta de productos a granel

En Administrador → Productos, elegí un producto a granel y presioná Cargar a granel. El formulario ya indica venta por peso. Completá el precio por kilo y, si corresponde, el stock en kg antes de guardar. Las presentaciones envasadas existentes se conservan.

## Presentaciones

Cada producto puede clasificarse como A granel, Envasado de fábrica, Por unidad o Sin clasificar. En Productos podés cargar distintas presentaciones del mismo artículo con sus propios precios, códigos y stock. Revisá las clasificaciones de los productos anteriores, ya que algunos se identifican inicialmente por su código o presentación.

## Descuento por pago contado

En Administrador → Descuento contado, elegí 0, 5, 10 o 15 %, o escribí un porcentaje manual y presioná Aplicar porcentaje. El valor inicial es 0 %. Se aplica al total de las ventas pagadas en Efectivo y queda registrado en la planilla y la exportación CSV.

## Turnos y productos frecuentes

En Ventas, abrí Ventas del turno para consultar ventas, formas de pago y efectivo esperado. Podés iniciar con un fondo de caja o dejar que la primera venta abra el turno con fondo cero. Para cerrarlo, ingresá el efectivo contado. La diferencia se guarda con el cierre. Los turnos se agrupan por el nombre del vendedor o caja. Las ventas previas sin turno se muestran por separado.

Con el pedido vacío aparecen los productos más vendidos según la cantidad de ventas en las que figuran. Si aún no hay ventas se muestran productos del catálogo.

## Cajas y arqueo

En Administrador → Cajas, creá cada caja y fijá su fondo inicial. Al abrir un turno, el valor configurado se propone como fondo y puede ajustarse. Al iniciar desde Administración → Ventas de empleados también se asigna la caja elegida al vendedor.

En Ventas → Ventas del turno, el efectivo esperado se calcula con fondo inicial + ventas en efectivo + ingresos − retiros. Registrá cada movimiento con su motivo. Al cerrar, ingresá el efectivo contado. QUVIG muestra la diferencia como contado menos esperado. El turno guarda caja, vendedores, pagos, movimientos, apertura y cierre. Un turno compartido por varios vendedores suma las ventas de todos.
