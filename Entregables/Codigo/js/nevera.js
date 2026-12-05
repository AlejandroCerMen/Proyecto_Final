const btnToggleConsejo = document.getElementById("btn-toggle-consejo");
const cajaConsejos = document.getElementById("caja-consejos");
const btnReordenar = document.getElementById("btn-reordenar");
const btnAnadir = document.getElementById("btn-anadir");
const cuerpoTabla = document.getElementById("cuerpo-tabla-alimentos");
const contadorTotal = document.getElementById("total-alimentos");
const contadorUrgentes = document.getElementById("total-urgentes");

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
    btnToggleConsejo.textContent = "Ocultar consejos de conservación";
  } else {
    cajaConsejos.style.display = "none";
    btnToggleConsejo.textContent = "Mostrar consejos de conservación";
  }
};

btnReordenar.onclick = function () {
  const filasCollection = cuerpoTabla.getElementsByTagName("tr");
  const filas = [];

  for (let i = 0; i < filasCollection.length; i++) {
    filas.push(filasCollection[i]);
  }

  for (let i = 0; i < filas.length; i++) {
    if (filas[i].getAttribute("data-estado") === "muy-urgente") {
      cuerpoTabla.appendChild(filas[i]);
    }
  }

  for (let i = 0; i < filas.length; i++) {
    if (filas[i].getAttribute("data-estado") === "urgente") {
      cuerpoTabla.appendChild(filas[i]);
    }
  }

  for (let i = 0; i < filas.length; i++) {
    const estado = filas[i].getAttribute("data-estado");
    if (estado !== "muy-urgente" && estado !== "urgente") {
      cuerpoTabla.appendChild(filas[i]);
    }
  }

  alert("Alimentos urgentes colocados al principio de la tabla.");
};

btnAnadir.onclick = function () {
  const nombreInput = document.getElementById("input-alimento");
  const categoriaInput = document.getElementById("select-categoria");
  const fechaInput = document.getElementById("input-fecha");
  const cantidadInput = document.getElementById("input-cantidad");
  const unidadInput = document.getElementById("select-unidad");

  const nombre = nombreInput.value.trim();
  const categoria = categoriaInput.value;
  const fecha = fechaInput.value;
  const cantidad = cantidadInput.value;
  const unidad = unidadInput.value;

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
    "<td><strong>" + nombre + "</strong> (" + cantidad + " " + unidad + ")</td>" +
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
  unidadInput.value = "unidades";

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