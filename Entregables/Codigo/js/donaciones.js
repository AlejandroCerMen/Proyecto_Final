document.addEventListener("DOMContentLoaded", function () {
  const formDonacion = document.getElementById("form-donacion");
  const btnRegistrar = document.getElementById("btn-registrar-donacion");
  const inputNombre = document.getElementById("donante-nombre");
  const inputEmail = document.getElementById("donante-email");
  const selectAlimento = document.getElementById("donante-alimento");
  const selectCentro = document.getElementById("donante-centro");
  const inputCantidad = document.getElementById("donante-cantidad");
  const checkCondiciones = document.getElementById("donante-condiciones");
  const mensajeExito = document.getElementById("mensaje-exito-donacion");
  const textoDetalleDonacion = document.getElementById("detalle-donacion");
  const filtroZona = document.getElementById("filtro-zona-comedor");
  const tablaComedores = document.getElementById("tabla-comedores");
  const cuerpoComedores = tablaComedores.getElementsByTagName("tbody")[0];
  const filasComedores = cuerpoComedores.getElementsByTagName("tr");

  btnRegistrar.onclick = function () {
    const nombre = inputNombre.value.trim();
    const email = inputEmail.value.trim();
    const alimento = selectAlimento.value;
    const centro = selectCentro.options[selectCentro.selectedIndex].text;
    const cantidad = inputCantidad.value;

    if (nombre === "" || email === "") {
      alert("Rellena tu nombre y correo electrónico.");
      return;
    }

    if (!checkCondiciones.checked) {
      alert("Marca la casilla de confirmación del estado de los alimentos.");
      return;
    }

    textoDetalleDonacion.textContent =
      "Gracias, " + nombre + ". Donación registrada: " + cantidad +
      " de " + alimento + " para " + centro + " (" + email + ").";
    mensajeExito.style.display = "block";
    formDonacion.reset();
  };

  filtroZona.onchange = function () {
    const zonaSeleccionada = filtroZona.value;

    for (let i = 0; i < filasComedores.length; i++) {
      const fila = filasComedores[i];
      const zonaFila = fila.getAttribute("data-zona");

      if (zonaSeleccionada === "todas" || zonaFila === zonaSeleccionada) {
        fila.style.display = "";
      } else {
        fila.style.display = "none";
      }
    }
  };
});