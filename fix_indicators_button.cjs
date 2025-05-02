const fs = require('fs');
const filePath = 'client/src/components/planning/CanvasMarketing.tsx';
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

// Verifica se a linha 913 contém o texto que queremos substituir
if (lines[912] && lines[912].includes('setIsObjectivesDialogOpen(true)')) {
  lines[912] = lines[912].replace('setIsObjectivesDialogOpen(true)', 'setIsIndicatorsDialogOpen(true)');
}

fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
console.log('Substituição realizada com sucesso');
