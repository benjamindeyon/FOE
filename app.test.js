const test = require("node:test");
const assert = require("node:assert/strict");
const { calculerCoefficients, formaterResultats } = require("./app.js");

test("calcule les résultats arrondis pour Phare avec P1″ = 484", () => {
  assert.deepEqual(calculerCoefficients(484), {
    p1Prime: 944,
    p2Prime: 472,
    p3Prime: 153,
    p4Prime: 38,
    p5Prime: 8,
  });
});

test("formate les résultats dans l’ordre demandé", () => {
  const resultats = calculerCoefficients(484);
  assert.equal(
    formaterResultats("Phare", resultats),
    "Phare : P5(8) P4(38) P3(153) P2(472) P1(944)",
  );
});
