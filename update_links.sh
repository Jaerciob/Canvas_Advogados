#!/bin/bash

# Backup original file
cp client/src/components/planning/CanvasMarketing.tsx client/src/components/planning/CanvasMarketing.tsx.bak2

# Links para perfil do mercado (substituindo vídeos do YouTube)
sed -i '443s|https://www.youtube.com/watch?v=q_NrzJBS7QI|https://replit.com/@jaerciob/xGram#/profile/mercado|' client/src/components/planning/CanvasMarketing.tsx
sed -i '618s|https://www.youtube.com/watch?v=q_NrzJBS7QI|https://replit.com/@jaerciob/xGram#/profile/mercado|' client/src/components/planning/CanvasMarketing.tsx
sed -i '991s|https://www.youtube.com/watch?v=q_NrzJBS7QI|https://replit.com/@jaerciob/xGram#/profile/mercado|' client/src/components/planning/CanvasMarketing.tsx

# Links para perfil de objetivos
sed -i '573s|https://www.youtube.com/watch?v=dR8QNfkKOCA|https://replit.com/@jaerciob/xGram#/profile/objetivo|' client/src/components/planning/CanvasMarketing.tsx
sed -i '692s|https://www.youtube.com/watch?v=dR8QNfkKOCA|https://replit.com/@jaerciob/xGram#/profile/objetivo|' client/src/components/planning/CanvasMarketing.tsx

# Links para perfil de estratégia
sed -i '777s|https://www.youtube.com/watch?v=pc0vrb5PLhw|https://replit.com/@jaerciob/xGram#/profile/estrategia|' client/src/components/planning/CanvasMarketing.tsx
sed -i '820s|https://www.youtube.com/watch?v=pc0vrb5PLhw|https://replit.com/@jaerciob/xGram#/profile/estrategia|' client/src/components/planning/CanvasMarketing.tsx
sed -i '876s|https://www.youtube.com/watch?v=pc0vrb5PLhw|https://replit.com/@jaerciob/xGram#/profile/estrategia|' client/src/components/planning/CanvasMarketing.tsx
