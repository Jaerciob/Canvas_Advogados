const fs = require('fs');
const path = require('path');

// Lê o arquivo original
const filePath = path.join('client', 'src', 'components', 'planning', 'CanvasMarketing.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Substituições para o bloco Mercado
content = content.replace(/onClick=\{\(\) => window\.open\('https:\/\/www\.youtube\.com\/watch\?v=q_NrzJBS7QI'.*?\)/g, 
  "onClick={() => window.open('https://replit.com/@jaerciob/xGram#/profile/mercado', '_blank')}");

// Substituições para o bloco Objetivos
content = content.replace(/onClick=\{\(\) => window\.open\('https:\/\/www\.youtube\.com\/watch\?v=dR8QNfkKOCA'.*?\)/g, 
  "onClick={() => window.open('https://replit.com/@jaerciob/xGram#/profile/objetivo', '_blank')}");

// Substituições para o bloco Estratégia
content = content.replace(/onClick=\{\(\) => window\.open\('https:\/\/www\.youtube\.com\/watch\?v=pc0vrb5PLhw'.*?\)/g, 
  "onClick={() => window.open('https://replit.com/@jaerciob/xGram#/profile/estrategia', '_blank')}");

// Escreve o conteúdo atualizado de volta no arquivo
fs.writeFileSync(filePath, content, 'utf8');

console.log('Atualizações de links concluídas!');
