# FOE

Application web pour calculer les coefficients P1′ à P5′ d’un bâtiment à partir de P1″. Les résultats sont arrondis à l’unité.

## Utilisation

Ouvre `index.html` dans un navigateur. Saisis le nom du bâtiment et la valeur de P1″, puis clique sur « Calculer ».

Exemple avec `Phare` et `484` :

```text
Phare : P5(8) P4(38) P3(153) P2(472) P1(944)
```

## Vérification

```bash
node --test app.test.js
```
