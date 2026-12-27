function calculerCoefficients(p1DoublePrime) {
  const p1Prime = Math.round(p1DoublePrime * 1.95);
  const p2DoublePrime = p1DoublePrime / 2;
  const p3DoublePrime = p2DoublePrime / 3;
  const p4DoublePrime = p3DoublePrime / 4;
  const p5DoublePrime = p4DoublePrime / 5;

  return {
    p1Prime,
    p2Prime: Math.round(p2DoublePrime * 1.95),
    p3Prime: Math.round(p3DoublePrime * 1.9),
    p4Prime: Math.round(p4DoublePrime * 1.9),
    p5Prime: Math.round(p5DoublePrime * 1.9),
  };
}

function formaterResultats(nomBatiment, resultats) {
  return `${nomBatiment} : P5(${resultats.p5Prime}) P4(${resultats.p4Prime}) P3(${resultats.p3Prime}) P2(${resultats.p2Prime}) P1(${resultats.p1Prime})`;
}

function initialiserApplication() {
  const form = document.getElementById("building-form");
  const nomBatiment = document.getElementById("building-name");
  const p1DoublePrime = document.getElementById("p1-double-prime");
  const resultValues = document.getElementById("result-values");

  function mettreAJourResultat() {
    const nom = nomBatiment.value.trim();
    const valeurP1 = Number(p1DoublePrime.value);

    if (!nom || !Number.isFinite(valeurP1) || valeurP1 < 0) {
      resultValues.textContent = "Saisis un nom et une valeur P1″ positive ou nulle.";
      return;
    }

    resultValues.textContent = formaterResultats(nom, calculerCoefficients(valeurP1));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    mettreAJourResultat();
  });
  form.addEventListener("input", mettreAJourResultat);
  mettreAJourResultat();
}

if (typeof document !== "undefined") {
  initialiserApplication();
}

if (typeof module !== "undefined") {
  module.exports = { calculerCoefficients, formaterResultats };
}
