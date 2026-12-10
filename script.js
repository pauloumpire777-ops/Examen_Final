
const formPedido = document.getElementById('formPedido');
const divResultado = document.getElementById('resultado');

function calcularPedido(cliente, producto, cantidad, precioUnitario) {
    const subtotal = cantidad * precioUnitario;
    const igv = subtotal * 0.18;
    let totalSinDescuento = subtotal + igv;
    let descuento = 0;
    if (totalSinDescuento > 200) {
        descuento = totalSinDescuento * 0.10;
    }
    const totalFinal = totalSinDescuento - descuento;
    return {
        cliente: cliente,
        producto: producto,
        cantidad: cantidad,
        precioUnitario: Number(precioUnitario.toFixed(2)),
        subtotal: Number(subtotal.toFixed(2)),
        igv: Number(igv.toFixed(2)),
        descuento: Number(descuento.toFixed(2)),
        total: Number(totalFinal.toFixed(2))
    };
}

function procesarRegistro(event) {
    event.preventDefault();
    try {
        const cliente = document.getElementById('cliente').value.trim();
        const producto = document.getElementById('producto').value.trim();
        const cantidadRaw = document.getElementById('cantidad').value.trim();
        const precioRaw = document.getElementById('precio').value.trim();
        if (
            cliente === '' ||
            producto === '' ||
            cantidadRaw === '' ||
            precioRaw === ''
        ) {
            throw new Error('Todos los campos son obligatorios.');
        }
        const cantidad = Number(cantidadRaw);
        const precio = Number(precioRaw);
        if (
            !Number.isFinite(cantidad) ||
            !Number.isFinite(precio) ||
            cantidad <= 0 ||
            precio <= 0
        ) {
            throw new Error('La cantidad y el precio deben ser mayores que cero.');
        }
        if (!Number.isInteger(cantidad)) {
            throw new Error('La cantidad debe ser un número entero.');
        }
        const pedido = calcularPedido(
            cliente,
            producto,
            cantidad,
            precio
        );
        divResultado.replaceChildren();
        const titulo = document.createElement('h3');
        titulo.textContent = 'Resumen del Pedido';
        divResultado.appendChild(titulo);

        const datos = [
            ['Cliente:', pedido.cliente],
            ['Producto:', pedido.producto],
            ['Cantidad:', pedido.cantidad],
            ['Precio Unitario:', 'S/ ' + pedido.precioUnitario.toFixed(2)],
            ['Subtotal:', 'S/ ' + pedido.subtotal.toFixed(2)],
            ['IGV (18%):', 'S/ ' + pedido.igv.toFixed(2)],
            ['Descuento (10% si el total supera S/ 200):', 'S/ ' + pedido.descuento.toFixed(2)],
            ['Total a Pagar:', 'S/ ' + pedido.total.toFixed(2)]
        ];

        datos.forEach(([etiqueta, valor]) => {

            const parrafo = document.createElement('p');
            const strong = document.createElement('strong');
            strong.textContent = etiqueta + ' ';
            parrafo.appendChild(strong);
            parrafo.appendChild(document.createTextNode(valor));
            divResultado.appendChild(parrafo);

        });
        console.log('Pedido registrado (JSON):');
        console.log(JSON.stringify(pedido, null, 2));

    } catch (error) {

        divResultado.replaceChildren();
        const mensaje = document.createElement('p');
        mensaje.style.color = 'red';
        const strong = document.createElement('strong');
        strong.textContent = 'Error: ';
        mensaje.appendChild(strong);
        mensaje.appendChild(document.createTextNode(error.message));
        divResultado.appendChild(mensaje);
        console.error('Error en el registro:', error.message);
    }
}

formPedido.addEventListener('submit', procesarRegistro);
