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

// Enlace al vídeo (se crea una sola vez y se coloca debajo de los pasos)
const parrafoVideo = document.createElement("p");
const enlaceVideo = document.createElement("a");
enlaceVideo.target = "_blank";
enlaceVideo.rel = "noopener";
parrafoVideo.appendChild(document.createTextNode("Vídeo con la receta: "));
parrafoVideo.appendChild(enlaceVideo);
cajaResultado.appendChild(parrafoVideo);

let ingredienteArrastrado = null;

const nombresIngredientes = {
  arroz: "el arroz",
  tomate: "los tomates",
  verdura: "las verduras",
  garbanzos: "los garbanzos",
  pollo: "el pollo",
  pan: "el pan",
  leche: "la leche"
};

/*
  Catálogo de recetas. Se recorre EN ORDEN y se elige la primera cuyos
  ingredientes obligatorios ("requiere") estén todos en la olla.
  Las recetas más específicas van primero y las de un solo ingrediente
  al final, así que cualquier combinación de la olla (127 posibles)
  siempre tiene una receta.
*/
const recetas = [
  {
    requiere: ["arroz", "pollo", "verdura"],
    nombre: "Paella de aprovechamiento",
    descripcion: "Arroz con pollo y verduras, un clásico valenciano para vaciar la nevera.",
    pasos: [
      "Sofríe las verduras troceadas en la olla con un chorrito de aceite.",
      "Añade el pollo desmenuzado y, si tienes tomate, rállalo y cuécelo hasta que pierda el agua.",
      "Incorpora el arroz, rehógalo y cúbrelo con el doble de caldo o agua.",
      "Cuece 18 minutos sin remover y deja reposar 5 minutos antes de servir."
    ],
    busqueda: "paella valenciana de pollo y verduras receta"
  },
  {
    requiere: ["arroz", "pollo"],
    nombre: "Arroz con pollo",
    descripcion: "Plato completo y sencillo para aprovechar el pollo cocinado que sobró.",
    pasos: [
      "Dora el pollo desmenuzado en la olla con un poco de aceite.",
      "Añade el arroz y rehógalo un par de minutos.",
      "Cubre con agua o caldo caliente (el doble que de arroz) y sazona.",
      "Cuece a fuego medio 18 minutos y deja reposar antes de servir."
    ],
    busqueda: "arroz con pollo fácil receta"
  },
  {
    requiere: ["arroz", "verdura"],
    nombre: "Arroz meloso de verduras",
    descripcion: "Arroz caldoso y ligero con todas las verduras que tengas a punto.",
    pasos: [
      "Sofríe las verduras troceadas hasta que estén tiernas.",
      "Añade el arroz y rehógalo un minuto.",
      "Cubre con caldo o agua (unas tres partes por una de arroz) y sazona.",
      "Cuece 18 minutos removiendo de vez en cuando hasta que quede meloso."
    ],
    busqueda: "arroz meloso de verduras receta"
  },
  {
    requiere: ["arroz", "garbanzos"],
    nombre: "Arroz con garbanzos",
    descripcion: "Plato de cuchara contundente y económico.",
    pasos: [
      "Rehoga el arroz en la olla con un poco de aceite y pimentón.",
      "Añade los garbanzos cocidos escurridos.",
      "Cubre con caldo o agua y cuece 15 minutos.",
      "Rectifica de sal y sirve caliente."
    ],
    busqueda: "arroz con garbanzos receta fácil"
  },
  {
    requiere: ["arroz", "tomate"],
    nombre: "Arroz con tomate",
    descripcion: "Receta de siempre: arroz sabroso con tomate maduro.",
    pasos: [
      "Ralla o tritura los tomates maduros.",
      "Sofríelos en la olla con aceite y sal hasta que se concentren.",
      "Añade el arroz y el doble de agua o caldo.",
      "Cuece 18 minutos y deja reposar 5 minutos."
    ],
    busqueda: "arroz con tomate receta"
  },
  {
    requiere: ["arroz", "leche"],
    nombre: "Arroz con leche",
    descripcion: "Postre cremoso para aprovechar el arroz y la leche.",
    pasos: [
      "Cuece el arroz 5 minutos en agua con una piel de limón o naranja.",
      "Escurre el agua y añade la leche caliente poco a poco.",
      "Cuece a fuego lento removiendo hasta que espese (unos 30 minutos).",
      "Añade azúcar y canela al gusto y deja templar."
    ],
    busqueda: "arroz con leche casero receta"
  },
  {
    requiere: ["arroz", "pan"],
    nombre: "Albóndigas de arroz y pan",
    descripcion: "Bolitas crujientes con arroz cocido y pan rallado.",
    pasos: [
      "Ralla el pan del día anterior para obtener pan rallado.",
      "Mezcla el arroz cocido con la mitad del pan rallado, sal y especias.",
      "Forma bolitas y rebózalas en el pan rallado restante.",
      "Dóralas en una sartén con aceite o hornéalas hasta que estén crujientes."
    ],
    busqueda: "croquetas de arroz receta aprovechamiento"
  },
  {
    requiere: ["garbanzos", "pollo"],
    nombre: "Guiso de garbanzos con pollo",
    descripcion: "Plato de cuchara con proteínas para aprovechar sobras.",
    pasos: [
      "Dora ligeramente el pollo desmenuzado en la olla.",
      "Añade los garbanzos cocidos y un poco de pimentón.",
      "Cubre con caldo y cuece 15 minutos a fuego suave.",
      "Aplasta unos garbanzos para espesar el caldo y sirve."
    ],
    busqueda: "guiso de garbanzos con pollo receta"
  },
  {
    requiere: ["garbanzos", "verdura"],
    nombre: "Potaje rápido de garbanzos y verduras",
    descripcion: "Plato de cuchara sencillo y nutritivo.",
    pasos: [
      "Sofríe las verduras (y el tomate, si lo hay) en una cazuela con un poco de aceite.",
      "Añade los garbanzos cocidos ya escurridos.",
      "Cubre con caldo o agua y deja hervir unos 15 minutos.",
      "Sirve caliente con un chorrito de aceite de oliva."
    ],
    busqueda: "potaje de garbanzos y verduras receta"
  },
  {
    requiere: ["garbanzos", "tomate"],
    nombre: "Garbanzos con tomate",
    descripcion: "Garbanzos en salsa de tomate casera.",
    pasos: [
      "Ralla los tomates y sofríelos con aceite y sal.",
      "Añade los garbanzos cocidos y un poco de pimentón.",
      "Cuece 10 minutos a fuego suave hasta que la salsa espese.",
      "Sirve caliente."
    ],
    busqueda: "garbanzos con tomate receta"
  },
  {
    requiere: ["garbanzos", "pan"],
    nombre: "Sopa de pan y garbanzos",
    descripcion: "Sopa castellana para aprovechar el pan duro.",
    pasos: [
      "Fríe el pan del día anterior en rebanadas finas con ajo.",
      "Añade pimentón y los garbanzos cocidos.",
      "Cubre con agua o caldo y cuece 10 minutos.",
      "Deja reposar para que el pan espese la sopa."
    ],
    busqueda: "sopa de ajo con garbanzos y pan receta"
  },
  {
    requiere: ["garbanzos", "leche"],
    nombre: "Crema suave de garbanzos",
    descripcion: "Crema ligera de garbanzos con un toque de leche.",
    pasos: [
      "Calienta los garbanzos cocidos con un poco de agua.",
      "Tritúralos junto con la leche hasta obtener una crema fina.",
      "Devuélvela a la olla y cuece 5 minutos a fuego bajo.",
      "Sazona y sirve con un hilo de aceite."
    ],
    busqueda: "crema de garbanzos receta"
  },
  {
    requiere: ["pollo", "pan", "leche"],
    nombre: "Croquetas caseras de pollo",
    descripcion: "Croquetas cremosas con el pollo y el pan que sobraron.",
    pasos: [
      "Calienta la leche y mezcla en ella pan rallado hasta formar una masa espesa.",
      "Añade el pollo muy picado y sazona.",
      "Deja enfriar, forma las croquetas y pásalas por pan rallado.",
      "Fríelas en aceite caliente hasta que estén doradas."
    ],
    busqueda: "croquetas de pollo caseras receta"
  },
  {
    requiere: ["pollo", "verdura"],
    nombre: "Salteado de pollo y verduras",
    descripcion: "Plato rápido y saludable en una sola olla.",
    pasos: [
      "Trocea las verduras y saltéalas a fuego fuerte con un poco de aceite.",
      "Añade el pollo desmenuzado y mezcla bien.",
      "Sazona con sal, pimienta y especias al gusto.",
      "Cocina 5 minutos más y sirve enseguida."
    ],
    busqueda: "salteado de pollo con verduras receta"
  },
  {
    requiere: ["pollo", "tomate"],
    nombre: "Pollo en salsa de tomate",
    descripcion: "Pollo tierno en salsa casera de tomate.",
    pasos: [
      "Ralla los tomates y sofríelos con aceite y sal.",
      "Añade el pollo desmenuzado.",
      "Cuece a fuego suave 10 minutos hasta que la salsa espese.",
      "Sirve caliente, ideal con pan para mojar."
    ],
    busqueda: "pollo en salsa de tomate receta"
  },
  {
    requiere: ["pollo", "leche"],
    nombre: "Pollo a la crema",
    descripcion: "Pollo con salsa suave de leche reducida.",
    pasos: [
      "Dora el pollo desmenuzado en la olla con un poco de aceite.",
      "Añade la leche, sal, pimienta y nuez moscada.",
      "Cuece a fuego bajo hasta que la salsa reduzca y espese.",
      "Sirve caliente."
    ],
    busqueda: "pollo a la crema de leche receta"
  },
  {
    requiere: ["pollo", "pan"],
    nombre: "Tostas de pollo desmenuzado",
    descripcion: "Merienda o cena rápida con pan y pollo.",
    pasos: [
      "Tuesta las rebanadas de pan.",
      "Calienta el pollo desmenuzado con un poco de aceite y especias.",
      "Reparte el pollo sobre las tostas.",
      "Sirve caliente."
    ],
    busqueda: "tostas de pollo desmenuzado receta"
  },
  {
    requiere: ["pan", "leche"],
    nombre: "Torrijas de aprovechamiento",
    descripcion: "Ideal para aprovechar el pan del día anterior y la leche fresca.",
    pasos: [
      "Corta el pan del día anterior en rebanadas.",
      "Moja las rebanadas en la leche fresca (con canela o azúcar si quieres).",
      "Dóralas en una sartén con un poco de aceite o mantequilla.",
      "Espolvorea con azúcar y canela y sirve."
    ],
    busqueda: "torrijas caseras receta"
  },
  {
    requiere: ["pan", "tomate"],
    nombre: "Tostadas con tomate triturado",
    descripcion: "Solución rápida para dar salida a tomates maduros y pan del día anterior.",
    pasos: [
      "Tuesta las rebanadas de pan.",
      "Tritura o ralla los tomates maduros con un poco de aceite y sal.",
      "Reparte el tomate sobre el pan y sirve."
    ],
    busqueda: "pan con tomate receta"
  },
  {
    requiere: ["pan", "verdura"],
    nombre: "Sopa de pan con verduras",
    descripcion: "Sopa espesa y reconfortante con pan duro.",
    pasos: [
      "Sofríe las verduras troceadas en la olla.",
      "Cubre con agua o caldo y cuece 15 minutos.",
      "Añade el pan en trozos y deja que se empape.",
      "Remueve hasta obtener una sopa espesa y sirve."
    ],
    busqueda: "sopa de pan con verduras receta"
  },
  {
    requiere: ["leche", "verdura"],
    nombre: "Crema de verduras",
    descripcion: "Crema suave para aprovechar las verduras blandas.",
    pasos: [
      "Cuece las verduras troceadas en agua con sal hasta que estén blandas.",
      "Escurre parte del agua y añade la leche.",
      "Tritura hasta obtener una crema fina.",
      "Calienta 2 minutos más y sirve."
    ],
    busqueda: "crema de verduras casera receta"
  },
  {
    requiere: ["leche", "tomate"],
    nombre: "Crema de tomate",
    descripcion: "Crema suave de tomate maduro con un toque de leche.",
    pasos: [
      "Sofríe los tomates troceados con aceite y sal.",
      "Cuece 10 minutos a fuego suave.",
      "Añade la leche y tritura hasta obtener una crema fina.",
      "Calienta sin que hierva y sirve."
    ],
    busqueda: "crema de tomate con leche receta"
  },
  {
    requiere: ["tomate", "verdura"],
    nombre: "Pisto de aprovechamiento",
    descripcion: "Sofrito de verduras y tomate, perfecto como guarnición.",
    pasos: [
      "Trocea las verduras y sofríelas a fuego medio con aceite.",
      "Añade los tomates rallados o picados.",
      "Cuece tapado a fuego suave 20 minutos.",
      "Sazona y sirve caliente o frío."
    ],
    busqueda: "pisto manchego receta"
  },

  // ---- Un solo ingrediente (garantizan que toda combinación tiene receta) ----
  {
    requiere: ["arroz"],
    nombre: "Arroz blanco al punto",
    descripcion: "Base sencilla para acompañar cualquier plato.",
    pasos: [
      "Rehoga el arroz con un poco de aceite.",
      "Añade el doble de agua y una pizca de sal.",
      "Cuece 18 minutos a fuego medio sin remover.",
      "Deja reposar 5 minutos y suelta los granos con un tenedor."
    ],
    busqueda: "como hacer arroz blanco receta"
  },
  {
    requiere: ["garbanzos"],
    nombre: "Garbanzos salteados con especias",
    descripcion: "Garbanzos crujientes para picar o acompañar.",
    pasos: [
      "Escurre y seca bien los garbanzos cocidos.",
      "Saltéalos en la olla con aceite a fuego fuerte.",
      "Añade pimentón, comino y sal.",
      "Sirve calientes."
    ],
    busqueda: "garbanzos salteados con especias receta"
  },
  {
    requiere: ["pollo"],
    nombre: "Pollo desmenuzado a la plancha",
    descripcion: "Pollo jugoso con ajo y limón.",
    pasos: [
      "Calienta aceite en la olla con un ajo laminado.",
      "Añade el pollo desmenuzado y saltea a fuego fuerte.",
      "Termina con unas gotas de limón, sal y pimienta.",
      "Sirve solo o como relleno de bocadillos."
    ],
    busqueda: "pollo desmenuzado receta"
  },
  {
    requiere: ["pan"],
    nombre: "Sopa de ajo con pan duro",
    descripcion: "Receta tradicional para aprovechar el pan del día anterior.",
    pasos: [
      "Dora unos ajos laminados en aceite.",
      "Añade pimentón y el pan en rebanadas finas.",
      "Cubre con agua o caldo y cuece 10 minutos.",
      "Sirve muy caliente."
    ],
    busqueda: "sopa de ajo castellana receta"
  },
  {
    requiere: ["leche"],
    nombre: "Leche caliente con canela",
    descripcion: "Bebida reconfortante para no tirar la leche.",
    pasos: [
      "Calienta la leche con una rama de canela y piel de limón.",
      "Retira antes de que hierva.",
      "Endulza al gusto y sirve templada."
    ],
    busqueda: "leche con canela y limón receta"
  },
  {
    requiere: ["tomate"],
    nombre: "Tomate aliñado",
    descripcion: "Ensalada rápida con tomates maduros.",
    pasos: [
      "Trocea los tomates y colócalos en un plato.",
      "Aliña con aceite de oliva, sal y orégano.",
      "Deja reposar 5 minutos y sirve."
    ],
    busqueda: "ensalada de tomate aliñado receta"
  },
  {
    requiere: ["verdura"],
    nombre: "Verduras salteadas",
    descripcion: "Salteado rápido de todas las verduras que tengas.",
    pasos: [
      "Lava y trocea las verduras.",
      "Saltéalas en la olla con aceite a fuego medio-fuerte.",
      "Sazona y cuece hasta que estén tiernas pero crujientes."
    ],
    busqueda: "verduras salteadas receta"
  }
];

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

function buscarReceta(hay) {
  for (let i = 0; i < recetas.length; i++) {
    const requeridos = recetas[i].requiere;
    let cumple = true;

    for (let j = 0; j < requeridos.length; j++) {
      if (!hay[requeridos[j]]) {
        cumple = false;
        break;
      }
    }

    if (cumple) {
      return recetas[i];
    }
  }
  return null;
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

  const receta = buscarReceta(hay);
  const pasos = receta.pasos.slice();

  // Ingredientes que están en la olla pero la receta no usa como base
  const sobrantes = [];
  for (const tipo in hay) {
    if (receta.requiere.indexOf(tipo) === -1) {
      sobrantes.push(nombresIngredientes[tipo]);
    }
  }

  if (sobrantes.length > 0) {
    pasos.push("Si quieres, añade también " + sobrantes.join(", ") +
      " a mitad de cocción para aprovecharlos.");
  }

  tituloReceta.textContent = receta.nombre;
  descReceta.textContent = receta.descripcion;
  pasosReceta.innerHTML = "";

  for (let j = 0; j < pasos.length; j++) {
    const li = document.createElement("li");
    li.textContent = pasos[j];
    pasosReceta.appendChild(li);
  }

  enlaceVideo.href = "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(receta.busqueda);
  enlaceVideo.textContent = "Ver \"" + receta.nombre + "\" en YouTube";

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