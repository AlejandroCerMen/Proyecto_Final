document.addEventListener("DOMContentLoaded", function () {
  const despensa = document.getElementById("contenedor-despensa");
  const olla = document.getElementById("zona-olla");
  const listaOlla = document.getElementById("ingredientes-olla");
  const textoOllaVacia = document.getElementById("texto-olla-vacia");
  const btnCocinar = document.getElementById("btn-cocinar");
  const btnReiniciar = document.getElementById("btn-reiniciar-olla");
  const panelResultado = document.getElementById("resultado-receta");
  const tituloReceta = document.getElementById("titulo-receta");
  const descReceta = document.getElementById("desc-receta");
  const pasosReceta = document.getElementById("pasos-receta");

  const ingredientes = despensa.getElementsByTagName("div");

  for (let i = 0; i < ingredientes.length; i++) {
    const ingrediente = ingredientes[i];
    ingrediente.draggable = true;
    ingrediente.ondragstart = function (e) {
      e.dataTransfer.setData("text/plain", this.id);
    };
  }

  olla.ondragover = function (e) {
    e.preventDefault();
    olla.classList.add("drag-sobre");
  };

  olla.ondragleave = function () {
    olla.classList.remove("drag-sobre");
  };

  olla.ondrop = function (e) {
    e.preventDefault();
    olla.classList.remove("drag-sobre");
    const idIngrediente = e.dataTransfer.getData("text/plain");
    const elemento = document.getElementById(idIngrediente);

    if (elemento) {
      textoOllaVacia.style.display = "none";
      listaOlla.appendChild(elemento);
    }
  };

  btnCocinar.onclick = function () {
    const elementosOlla = listaOlla.getElementsByTagName("div");

    if (elementosOlla.length === 0) {
      alert("La olla está vacía. Arrastra algún ingrediente primero.");
      return;
    }

    const tipos = [];
    for (let i = 0; i < elementosOlla.length; i++) {
      tipos.push(elementosOlla[i].getAttribute("data-tipo"));
    }

    let receta = {
      titulo: "Salteado Rápido de Aprovechamiento",
      descripcion: "Receta sencilla para aprovechar lo que tienes en la nevera.",
      pasos: [
        "Pon un poco de aceite en una sartén y caliéntalo.",
        "Añade los ingredientes troceados y saltéalos unos minutos.",
        "Echa sal y especias al gusto y sírvelo caliente."
      ]
    };

    if (tipos.indexOf("arroz") !== -1 && (tipos.indexOf("verdura") !== -1 || tipos.indexOf("tomate") !== -1)) {
      receta = {
        titulo: "Arroz Meloso de la Huerta",
        descripcion: "Para aprovechar verduras o tomates maduros con arroz.",
        pasos: [
          "Sofríe el tomate y las verduras en una cazuela.",
          "Añade agua o caldo y lleva a ebullición.",
          "Echa el arroz y cuece unos 16-18 minutos.",
          "Deja reposar un par de minutos antes de servir."
        ]
      };
    } else if (tipos.indexOf("pan") !== -1 && tipos.indexOf("leche") !== -1) {
      receta = {
        titulo: "Torrijas Caseras",
        descripcion: "Ideal para aprovechar el pan del día anterior.",
        pasos: [
          "Corta el pan en rebanadas.",
          "Calienta la leche con canela o cáscara de naranja.",
          "Moja el pan en la leche y dóralo en la sartén."
        ]
      };
    } else if (tipos.indexOf("garbanzos") !== -1 || tipos.indexOf("pollo") !== -1) {
      receta = {
        titulo: "Ropa Vieja",
        descripcion: "Aprovechamiento de restos de pollo o garbanzos cocidos.",
        pasos: [
          "Desmenuza el pollo si tienes.",
          "Saltea todo junto en una sartén con un poco de aceite y ajo.",
          "Sirve caliente."
        ]
      };
    }

    tituloReceta.textContent = receta.titulo;
    descReceta.textContent = receta.descripcion;
    pasosReceta.innerHTML = "";

    for (let i = 0; i < receta.pasos.length; i++) {
      const li = document.createElement("li");
      li.textContent = receta.pasos[i];
      pasosReceta.appendChild(li);
    }

    panelResultado.style.display = "block";
  };

  btnReiniciar.onclick = function () {
    const elementosOlla = listaOlla.getElementsByTagName("div");

    for (let i = elementosOlla.length - 1; i >= 0; i--) {
      despensa.appendChild(elementosOlla[i]);
    }

    textoOllaVacia.style.display = "block";
    panelResultado.style.display = "none";
  };
});