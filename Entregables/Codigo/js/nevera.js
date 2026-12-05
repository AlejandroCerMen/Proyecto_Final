document.addEventListener("DOMContentLoaded", function () {
  const btnToggleConsejo = document.getElementById("btn-toggle-consejo");
  const cajaConsejos = document.getElementById("caja-consejos");
  const btnModoAlerta = document.getElementById("btn-modo-alerta");
  const btnReordenar = document.getElementById("btn-reordenar");
  const btnAnadir = document.getElementById("btn-anadir");
  const cuerpoTabla = document.getElementById("cuerpo-tabla-alimentos");
  const contadorTotal = document.getElementById("total-alimentos");
  const contadorUrgentes = document.getElementById("total-urgentes");

  let modoAlertaActivo = false;

  function prepararBotonEliminar(boton) {
    boton.onclick = function () {
      const fila = this.parentNode.parentNode;
      if (fila) {
        cuerpoTabla.removeChild(fila);
        actualizarContadores();
      }
    };
  }

  btnToggleConsejo.onclick = function () {
    if (cajaConsejos.style.display === "none" || cajaConsejos.style.display === "") {
      cajaConsejos.style.display = "block";
      btnToggleConsejo.textContent = "Ocultar Consejos de Conservación";
    } else {
      cajaConsejos.style.display = "none";
      btnToggleConsejo.textContent = "Mostrar Consejos de Conservación";
    }
  };

  btnModoAlerta.onclick = function () {
    modoAlertaActivo = !modoAlertaActivo;
    const filas = cuerpoTabla.getElementsByTagName("tr");

    for (let i = 0; i < filas.length; i++) {
      const fila = filas[i];
      const estado = fila.getAttribute("data-estado");

      if (modoAlertaActivo) {
        if (estado === "urgente") {
          fila.style.backgroundColor = "#fff3cd";
          fila.style.fontWeight = "bold";
          fila.style.borderLeft = "5px solid orange";
          fila.style.opacity = "1";
        } else if (estado === "muy-urgente") {
          fila.style.backgroundColor = "#ffe5e5";
          fila.style.fontWeight = "bold";
          fila.style.borderLeft = "5px solid red";
          fila.style.opacity = "1";
        } else {
          fila.style.opacity = "0.6";
        }
      } else {
        fila.style.backgroundColor = "";
        fila.style.fontWeight = "normal";
        fila.style.borderLeft = "";
        fila.style.opacity = "1";
      }
    }

    if (modoAlertaActivo) {
      btnModoAlerta.textContent = "Desactivar Modo Alerta";
    } else {
      btnModoAlerta.textContent = "Activar Modo Alerta de Caducidad";
    }
  };

  btnReordenar.onclick = function () {
    const filas = cuerpoTabla.getElementsByTagName("tr");

    for (let i = filas.length - 1; i >= 0; i--) {
      const fila = filas[i];
      const estado = fila.getAttribute("data-estado");
      if (estado === "urgente" || estado === "muy-urgente") {
        cuerpoTabla.insertBefore(fila, cuerpoTabla.firstChild);
      }
    }

    alert("Alimentos urgentes colocados al principio de la tabla.");
  };

  btnAnadir.onclick = function () {
    const nombreInput = document.getElementById("input-alimento");
    const categoriaInput = document.getElementById("select-categoria");
    const fechaInput = document.getElementById("input-fecha");
    const cantidadInput = document.getElementById("input-cantidad");

    const nombre = nombreInput.value.trim();
    const categoria = categoriaInput.value;
    const fecha = fechaInput.value;
    const cantidad = cantidadInput.value;

    if (nombre === "" || fecha === "") {
      alert("Introduce el nombre del alimento y su fecha de caducidad.");
      return;
    }

    const fechaCad = new Date(fecha);
    const hoy = new Date();
    const diferenciaDias = Math.ceil((fechaCad - hoy) / (1000 * 60 * 60 * 24));

    let estadoTexto = "Óptimo";
    let estadoClase = "estado-optimo";
    let dataEstado = "optimo";

    if (diferenciaDias <= 1) {
      estadoTexto = "¡Consumir ya!";
      estadoClase = "estado-caducando";
      dataEstado = "muy-urgente";
    } else if (diferenciaDias <= 3) {
      estadoTexto = "Próximo a vencer";
      estadoClase = "estado-pronto";
      dataEstado = "urgente";
    }

    const nuevaFila = document.createElement("tr");
    nuevaFila.setAttribute("data-estado", dataEstado);
    nuevaFila.innerHTML =
      "<td><strong>" + nombre + "</strong> (" + cantidad + ")</td>" +
      "<td>" + categoria + "</td>" +
      "<td>" + fecha + "</td>" +
      "<td><span class='etiqueta-estado " + estadoClase + "'>" + estadoTexto + "</span></td>" +
      "<td><button type='button' class='btn-peligro btn-eliminar'>Eliminar</button></td>";

    const nuevoBotonEliminar = nuevaFila.getElementsByTagName("button")[0];
    prepararBotonEliminar(nuevoBotonEliminar);

    cuerpoTabla.appendChild(nuevaFila);

    nombreInput.value = "";
    fechaInput.value = "";
    cantidadInput.value = "1";

    actualizarContadores();
  };

  function actualizarContadores() {
    const filas = cuerpoTabla.getElementsByTagName("tr");
    let urgentes = 0;

    for (let i = 0; i < filas.length; i++) {
      const estado = filas[i].getAttribute("data-estado");
      if (estado === "urgente" || estado === "muy-urgente") {
        urgentes++;
      }
    }

    contadorTotal.textContent = filas.length;
    contadorUrgentes.textContent = urgentes;
  }

  const botonesIniciales = cuerpoTabla.getElementsByTagName("button");
  for (let i = 0; i < botonesIniciales.length; i++) {
    prepararBotonEliminar(botonesIniciales[i]);
  }

  actualizarContadores();
});