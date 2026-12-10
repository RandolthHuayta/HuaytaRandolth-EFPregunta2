const boton = document.getElementById("btnRegistrar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function () {
  try {
    const cliente = document.getElementById("cliente").value.trim();
    const producto = document.getElementById("producto").value.trim();
    const cantidad = Number(document.getElementById("cantidad").value);
    const precio = Number(document.getElementById("precio").value);

    if (cliente === "" || producto === "") {
      throw new Error("Complete el cliente y el producto.");
    }
    if (isNaN(cantidad) || isNaN(precio) || cantidad <= 0 || precio <= 0) {
      throw new Error("Cantidad y precio deben ser mayores a 0.");
    }

    const subtotal = cantidad * precio;
    const igv = subtotal * 0.18;
    let total = subtotal + igv;
    let descuento = 0;

    if (total > 200) {
      descuento = total * 0.10;
      total = total - descuento;
    }

    const pedido = {
      cliente: cliente,
      producto: producto,
      cantidad: cantidad,
      precio: precio,
      subtotal: subtotal,
      igv: igv,
      descuento: descuento,
      total: total
    };

    resultado.textContent =
      "Cliente: " + pedido.cliente +
      " Producto: " + pedido.producto +
      " Subtotal: S/ " + pedido.subtotal +
      " IGV: S/ " + pedido.igv +
      " Descuento: S/ " + pedido.descuento +
      " Total: S/ " + pedido.total;

    console.log(JSON.stringify(pedido, null, 2));
  } catch (error) {
    resultado.style.color = "red";
    resultado.textContent = error.message;
  }
});