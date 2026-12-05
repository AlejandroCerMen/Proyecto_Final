const contenedorDespensa = document.getElementById("contenedor-despensa");
const zonaOlla = document.getElementById("zona-olla");
const ingredientesOlla = document.getElementById("ingredientes-olla");
const textoOllaVacia = document.getElementById("texto-olla-vacia");
const btnCocinar = document.getElementById("btn-cocinar");
const btnReiniciar = document.getElementById("btn-reiniciar-olla");
const cajaResultado = document.getElementById("resultado-receta");
const tituloReceta = document.getElementById("titulo-receta");
const descReceta = document.getElementById("desc-receta");
const pasosReceta = document.getElementById("pasos-receta");

let ingredienteArrastrado = null;

function prepararIngrediente(elemento) {
  elemento.setAttribute("draggable", "true");

  elemento.ondragstart = function () {
    ingredienteArrastrado = this;
  };
}

function actualizarTextoOlla() {
  const itemsEnOlla = ingredientesOlla.getElementsByTagName("div");
  if (itemsEnOlla.length > 0) {
    textoOllaVacia.style.display = "none";
  } else {
    textoOllaVacia.style.display = "block";
  }
}

zonaOlla.ondragover = function (evento) {
  evento.preventDefault();
  zonaOlla.className = "zona-drop drag-sobre";
};

zonaOlla.ondragleave = function () {
  zonaOlla.className = "zona-drop";
};

zonaOlla.ondrop = function (evento) {
  evento.preventDefault();
  zonaOlla.className = "zona-drop";

  if (ingredienteArrastrado && ingredienteArrastrado.parentNode !== ingredientesOlla) {
    ingredientesOlla.appendChild(ingredienteArrastrado);
    actualizarTextoOlla();
  }
};

btnCocinar.onclick = function () {
  const itemsEnOlla = ingredientesOlla.getElementsByTagName("div");

  if (itemsEnOlla.length === 0) {
    alert("Arrastra al menos un ingrediente a la olla antes de cocinar.");
    return;
  }

  const hay = {};
  for (let i = 0; i < itemsEnOlla.length; i++) {
    const tipo = itemsEnOlla[i].getAttribute("data-tipo");
    hay[tipo] = true;
  }

  let nombre = "Salteado de aprovechamiento";
  let descripcion = "Receta rápida para aprovechar los ingredientes que tienes a punto.";
  const pasos = [];

  if (hay.arroz && (hay.verdura || hay.pollo || hay.tomate)) {
    nombre = "Arroz de aprovechamiento al estilo de la casa";
    descripcion = "Aprovecha el arroz y los ingredientes que tienes en la nevera en una sola olla.";
    pasos.push("Haz un sofrito con tomate maduro y las verduras o el pollo que tengas.");
    pasos.push("Incorpora el arroz y rehoga un par de minutos.");
    pasos.push("Añade agua o caldo y cuece hasta que el arroz esté en su punto.");
  } else if (hay.garbanzos && (hay.verdura || hay.tomate)) {
    nombre = "Potaje rápido de garbanzos y verduras";
    descripcion = "Plato de cuchara sencillo y nutritivo con garbanzos cocidos y verduras.";
    pasos.push("Sofríe las verduras y el tomate en una cazuela con un poco de aceite.");
    pasos.push("Añade los garbanzos cocidos ya escurridos.");
    pasos.push("Cubre con caldo o agua, deja hervir unos minutos y sirve caliente.");
  } else if (hay.pan && hay.leche) {
    nombre = "Torrijas o pan con leche de aprovechamiento";
    descripcion = "Ideal para aprovechar el pan del día anterior y la leche fresca.";
    pasos.push("Corta el pan del día anterior en rebanadas.");
    pasos.push("Moja las rebanadas en la leche fresca.");
    pasos.push("Dóralas en una sartén con un poco de aceite o mantequilla.");
  } else if (hay.pan && hay.tomate) {
    nombre = "Tostadas con tomate triturado";
    descripcion = "Solución rápida para dar salida a tomates maduros y pan del día anterior.";
    pasos.push("Tuesta las rebanadas de pan.");
    pasos.push("Tritura o ralla los tomates maduros con un poco de aceite y sal.");
    pasos.push("Reparte el tomate sobre el pan y sirve.");
  } else {
    pasos.push("Lava y trocea los ingredientes seleccionados.");
    pasos.push("Cocínalos en sartén u olla a fuego medio hasta que estén tiernos.");
    pasos.push("Ajusta de sal y especias al gusto antes de servir.");
  }

  tituloReceta.textContent = nombre;
  descReceta.textContent = descripcion;
  pasosReceta.innerHTML = "";

  for (let j = 0; j < pasos.length; j++) {
    const li = document.createElement("li");
    li.textContent = pasos[j];
    pasosReceta.appendChild(li);
  }

  cajaResultado.style.display = "block";
};

btnReiniciar.onclick = function () {
  const itemsEnOlla = ingredientesOlla.getElementsByTagName("div");

  while (itemsEnOlla.length > 0) {
    contenedorDespensa.appendChild(itemsEnOlla[0]);
  }

  actualizarTextoOlla();
  cajaResultado.style.display = "none";
};

const ingredientesIniciales = contenedorDespensa.getElementsByTagName("div");
for (let i = 0; i < ingredientesIniciales.length; i++) {
  prepararIngrediente(ingredientesIniciales[i]);
}

actualizarTextoOlla();