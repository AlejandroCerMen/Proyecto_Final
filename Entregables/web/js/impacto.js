const sliderKilos = document.getElementById("slider-kilos");
const spanKilosValor = document.getElementById("valor-kilos-slider");
const inputPersonas = document.getElementById("input-personas");
const selectTipoAlimento = document.getElementById("select-tipo-alimento");
const resKilosAno = document.getElementById("res-kilos-ano");
const resCo2Ano = document.getElementById("res-co2-ano");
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
    alert("El número de personas debe ser al menos 1.");
    numPersonas = 1;
    inputPersonas.value = 1;
  }

  const factorCo2 = parseFloat(selectTipoAlimento.value);
  const nombreTipo = selectTipoAlimento.options[selectTipoAlimento.selectedIndex].text;
  const kilosTotalesAno = kilosSemana * 52;
  const kilosPorPersonaAno = kilosTotalesAno / numPersonas;
  const co2Evitado = kilosTotalesAno * factorCo2;

  resKilosAno.textContent = Math.round(kilosTotalesAno);
  resCo2Ano.textContent = Math.round(co2Evitado);

  const mediaRedondeada = Math.round(kilosPorPersonaAno);

  if (kilosPorPersonaAno >= 75) {
    badgeNivel.textContent = "Nivel 3: campeón de la sostenibilidad";
    badgeNivel.style.backgroundColor = "forestgreen";
    mensajeNivel.textContent =
      "Muy buen ritmo: " + mediaRedondeada + " kg/año por persona (" + nombreTipo + ").";
  } else if (kilosPorPersonaAno >= 35) {
    badgeNivel.textContent = "Nivel 2: guardián de la huerta";
    badgeNivel.style.backgroundColor = "dodgerblue";
    mensajeNivel.textContent =
      "Buen aprovechamiento: " + mediaRedondeada + " kg/año por persona (" + nombreTipo + ").";
  } else {
    badgeNivel.textContent = "Nivel 1: iniciado verde";
    badgeNivel.style.backgroundColor = "goldenrod";
    mensajeNivel.textContent =
      "Margen de mejora: " + mediaRedondeada + " kg/año por persona (" + nombreTipo + ").";
  }
}

inputPersonas.onchange = calcularImpacto;
selectTipoAlimento.onchange = calcularImpacto;

calcularImpacto();