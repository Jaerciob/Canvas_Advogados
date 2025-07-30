const fs = require('fs');

// Lê o arquivo
const filePath = 'client/src/components/planning/CanvasMarketing.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Lista de padrões de substituição com suas linhas aproximadas
const replacements = [
  {
    search: /onClick=\{\(\) => window\.open\('https:\/\/www\.youtube\.com\/watch\?v=dR8QNfkKOCA', '_blank'\)\}/g,
    replace: 'onClick={() => setIsObjectivesDialogOpen(true)}'
  },
  {
    search: /onClick=\{\(\) => window\.open\('https:\/\/www\.youtube\.com\/watch\?v=q_NrzJBS7QI', '_blank'\)\}/g,
    replace: 'onClick={() => setIsFunnelDialogOpen(true)}'
  },
  {
    search: /onClick=\{\(\) => window\.open\('https:\/\/www\.youtube\.com\/watch\?v=pc0vrb5PLhw', '_blank'\)\}/g,
    replace: 'onClick={() => setIsPositioningDialogOpen(true)}'
  }
];

// Aplica as substituições
for (const { search, replace } of replacements) {
  content = content.replace(search, replace);
}

// Escreve de volta no arquivo
fs.writeFileSync(filePath, content, 'utf8');
console.log('Substituições realizadas com sucesso');
