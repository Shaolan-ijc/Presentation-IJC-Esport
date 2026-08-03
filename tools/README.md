# Export du deck vers PowerPoint / Google Slides

`presentation-esport-ijc.pptx` est **généré** depuis `presentation-esport-ijc.html`.
La source à modifier reste toujours le HTML ; le pptx se régénère ensuite.

## Régénérer

```bash
npm install playwright pptxgenjs
node tools/render.mjs   # rend les 61 slides en 1920x1080 + extrait les notes
node tools/build.mjs    # assemble le .pptx 16:9 avec les notes de l'orateur
```

Les chemins absolus en tête des deux scripts sont à adapter si le dépôt
est cloné ailleurs.

## Comment l'ouvrir dans Google Slides

1. Aller sur drive.google.com
2. Nouveau > Importer un fichier > choisir `presentation-esport-ijc.pptx`
3. Clic droit sur le fichier > Ouvrir avec > Google Slides
4. Fichier > Enregistrer au format Google Slides (sinon il reste en mode PowerPoint)

Les notes de l'orateur sont conservées à l'import : Affichage > Notes du présentateur.

## Ce que l'export conserve — et ce qu'il ne conserve pas

| Conservé | Non conservé |
|---|---|
| Le rendu exact de chaque slide (image 1920x1080) | Le texte éditable — chaque slide est une image |
| Les notes de l'orateur, sur les 61 slides | Les animations et le défilement |
| Le format 16:9 | Le chronomètre et la navigation clavier |

Pour corriger une faute de frappe : modifier le HTML, puis relancer les deux
scripts. Corriger directement dans Google Slides n'est pas possible, le texte
est aplati dans l'image.
