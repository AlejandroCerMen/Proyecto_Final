document.addEventListener("DOMContentLoaded", function () {
  const sliderKilos = document.getElementById("slider-kilos");
  const spanKilosValor = document.getElementById("valor-kilos-slider");
  const inputPersonas = document.getElementById("input-personas");
  const selectTipoAlimento = document.getElementById("select-tipo-alimento");
  const resKilosAnio = document.getElementById("res-kilos-anio");
  const resCo2Anio = document.getElementById("res-co2-anio");
  const badgeNivel = document.getElementById("badge-nivel-sostenible");
  const mensajeNivel = document.getElementById("mensaje-nivel");

  sliderKilos.oninput = function () {
    spanKilosValor.textContent = sliderKilos.value + " kg";
    calcularImpacto();
  };

  function calcularImpacto() {
    const kilosSemana = parseFloat(sliderKilos.value);
    let numPersonas = parseInt(inputPersonas.value, 10);

    if (!numPersonas || numPersonas < 1) {
      numPersonas = 1;
      inputPersonas.value = 1;
    }

    const factorCo2 = parseFloat(selectTipoAlimento.value);
    const nombreTipo = selectTipoAlimento.options[selectTipoAlimento.selectedIndex].text;
    const kilosTotalesAnio = kilosSemana * 52;
    const kilosPorPersonaAnio = kilosTotalesAnio / numPersonas;
    const co2Evitado = kilosTotalesAnio * factorCo2;

    resKilosAnio.textContent = Math.round(kilosTotalesAnio);
    resCo2Anio.textContent = Math.round(co2Evitado);

    const mediaRedondeada = Math.round(kilosPorPersonaAnio);

    if (kilosPorPersonaAnio >= 75) {
      badgeNivel.textContent = "Nivel 3: Campeón de la Sostenibilidad";
      badgeNivel.style.backgroundColor = "#16a34a";
      mensajeNivel.textContent =
        "Muy buen ritmo: " + mediaRedondeada + " kg/año por persona (" + nombreTipo + ").";
    } else if (kilosPorPersonaAnio >= 35) {
      badgeNivel.textContent = "Nivel 2: Guardián de la Huerta";
      badgeNivel.style.backgroundColor = "#0284c7";
      mensajeNivel.textContent =
        "Buen aprovechamiento: " + mediaRedondeada + " kg/año por persona (" + nombreTipo + ").";
    } else {
      badgeNivel.textContent = "Nivel 1: Iniciado Verde";
      badgeNivel.style.backgroundColor = "#eab308";
      mensajeNivel.textContent =
        "Margen de mejora: " + mediaRedondeada + " kg/año por persona (" + nombreTipo + ").";
    }
  }

  inputPersonas.onchange = calcularImpacto;
  selectTipoAlimento.onchange = calcularImpacto;

  calcularImpacto();
});