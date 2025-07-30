const fs = require('fs');
const filePath = 'client/src/components/planning/CanvasMarketing.tsx';
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

// Verifica a linha 1047 e substitui se for setIsPositioningDialogOpen
if (lines[1046] && lines[1046].includes('setIsPositioningDialogOpen(true)')) {
  lines[1046] = lines[1046].replace('setIsPositioningDialogOpen(true)', 'setIsMessagesDialogOpen(true)');
}

// Verifica a linha 1106 e substitui se for setIsPositioningDialogOpen
if (lines[1105] && lines[1105].includes('setIsPositioningDialogOpen(true)')) {
  lines[1105] = lines[1105].replace('setIsPositioningDialogOpen(true)', 'setIsStrategyDialogOpen(true)');
}

fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
console.log('Substituições adicionais realizadas com sucesso');
