// Gera o Pac-Man das contribuições com a paleta do header.
// Usa a biblioteca direto, porque a action oficial envia o usuário para um ranking externo.
import fs from 'node:fs';
import path from 'node:path';
import { ArcadeRenderer } from 'pacman-contribution-graph';

const username = process.env.GITHUB_USER ?? 'kaianvs';
const output = process.argv[2] ?? 'dist/pacman.svg';

const COLORS = {
  '#0d1117': '#0C002D', // fundo
  '#ffffff': '#6C3CFF', // paredes
  '#8b949e': '#94A3B8', // meses
  '#161b22': '#1D0B52', // sem contribuições
  '#0e4429': '#3E219E',
  '#006d32': '#6C3CFF',
  '#26a641': '#A181FF',
  '#39d353': '#E0D6FF', // mais contribuições
  yellow: '#38BDF8', // Pac-Man
  red: '#F0F9FF', // Pac-Man com poder
};
const MONTHS = { Feb: 'Fev', Apr: 'Abr', May: 'Mai', Aug: 'Ago', Sep: 'Set', Oct: 'Out', Dec: 'Dez' };
const GHOST_STYLE = `<style>
[id^="ghost-blinky"] image { filter: hue-rotate(285deg); }
[id^="ghost-clyde"] image { filter: hue-rotate(240deg); }
[id^="ghost-pinky"] image { filter: hue-rotate(310deg); }
[id^="ghost-inky"] image { filter: hue-rotate(90deg); }
</style>`;

const applyPalette = (svg) =>
  svg
    .replace(/#[0-9a-f]{6}\b|(?<=["';])(?:yellow|red)(?=["';])/gi, (c) => COLORS[c.toLowerCase()] ?? c)
    .replace(/>(\s*)(Feb|Apr|May|Aug|Sep|Oct|Dec)(\s*)</g, (_, a, m, b) => `>${a}${MONTHS[m]}${b}<`)
    .replace('<defs>', `${GHOST_STYLE}<defs>`);

await new ArcadeRenderer({
  game: 'pacman',
  platform: 'github',
  username,
  gameTheme: 'github-dark',
  githubSettings: { accessToken: process.env.GITHUB_TOKEN ?? '' },
  svgCallback: (svg) => {
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, applyPalette(svg));
    console.log(`SVG salvo em ${output}`);
  },
}).start();
