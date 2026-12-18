// Carrito simple: alerta con nombre, precio, cantidad y total acumulados
let cantidad = 0;
let total = 0;

document.querySelectorAll('.btn-comprar').forEach(boton => {
  boton.addEventListener('click', () => {
    const nombre = boton.dataset.nombre;
    const precio = parseFloat(boton.dataset.precio);
    cantidad++;
    total += precio;
    document.querySelectorAll('.contador-carrito').forEach(c => c.textContent = cantidad);
    alert(`Juego: ${nombre}\nPrecio: $${precio.toFixed(2)}\nProductos en carrito: ${cantidad}\nTotal acumulado: $${total.toFixed(2)}`);

    const textoOriginal = boton.textContent;
    boton.textContent = 'Agregado ✓';
    boton.classList.replace('btn-purple', 'btn-success');
    setTimeout(() => {
      boton.textContent = textoOriginal;
      boton.classList.replace('btn-success', 'btn-purple');
    }, 1500);
  });
});
