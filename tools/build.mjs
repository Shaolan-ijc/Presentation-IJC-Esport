// Assemble les 61 rendus en un .pptx 16:9 avec les notes de l'orateur.
import pptxgen from 'pptxgenjs';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const BASE   = '/tmp/claude-0/-home-user-Presentation-IJC-Esport/68c82a91-7ba5-5862-a78f-1678c034699f/scratchpad/export';
const SLIDES = join(BASE, 'slides');
const OUT    = '/home/user/Presentation-IJC-Esport/presentation-esport-ijc.pptx';

const notes = JSON.parse(readFileSync(join(BASE, 'notes.json'), 'utf8'));
const files = readdirSync(SLIDES).filter(f => f.endsWith('.jpg')).sort();

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';               // 13.333 x 7.5 pouces = 16:9, a definir AVANT d'ajouter des slides
pres.author  = 'Ici Japon Corp. Esport';
pres.company = 'Ici Japon Corp. Esport';
pres.title   = "Le monde de l'esport";
pres.subject = "Presentation pour colleges et lycees";

files.forEach((f, i) => {
  const slide = pres.addSlide();
  const b64 = readFileSync(join(SLIDES, f)).toString('base64');
  // image plein cadre : le rendu HTML est deja en 16:9, aucune deformation
  slide.addImage({ data: 'image/jpeg;base64,' + b64, x: 0, y: 0, w: 13.333, h: 7.5 });
  if (notes[i]) slide.addNotes(notes[i]);
});

await pres.writeFile({ fileName: OUT });
console.log('ecrit :', OUT, '·', files.length, 'slides');
