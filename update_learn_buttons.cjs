const fs = require('fs');

// Lê o arquivo
const filePath = 'client/src/components/planning/CanvasMarketing.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Lista de padrões de substituição
const replacements = [
  {
    search: "onClick={() => window.open('https://www.youtube.com/watch?v=dR8QNfkKOCA', '_blank')}",
    replace: "onClick={() => setIsObjectivesDialogOpen(true)}"
  },
  {
    search: "onClick={() => window.open('https://www.youtube.com/watch?v=q_NrzJBS7QI', '_blank')}",
    replace: "onClick={() => setIsFunnelDialogOpen(true)}"
  },
  {
    search: "onClick={() => window.open('https://www.youtube.com/watch?v=pc0vrb5PLhw', '_blank')}",
    replace: "onClick={() => setIsPositioningDialogOpen(true)}"
  }
];

// Aplica as substituições
let modifiedContent = content;
for (const { search, replace } of replacements) {
  modifiedContent = modifiedContent.split(search).join(replace);
}

// Escreve de volta no arquivo
fs.writeFileSync(filePath, modifiedContent, 'utf8');
console.log('Substituições realizadas com sucesso');
