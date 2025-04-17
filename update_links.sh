#!/bin/bash

# Backup original file
cp client/src/components/planning/CanvasMarketing.tsx client/src/components/planning/CanvasMarketing.tsx.bak

# Replace mercado links in line 443
sed -i -E '443 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=q_NrzJBS7QI'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/mercado'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace mercado links in line 618
sed -i -E '618 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=q_NrzJBS7QI'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/mercado'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace mercado links in line 991
sed -i -E '991 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=q_NrzJBS7QI'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/mercado'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace objetivos links in line 573
sed -i -E '573 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=dR8QNfkKOCA'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/objetivo'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace objetivos links in line 692
sed -i -E '692 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=dR8QNfkKOCA'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/objetivo'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace estrategia links in line 777
sed -i -E '777 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=pc0vrb5PLhw'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/estrategia'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace estrategia links in line 820
sed -i -E '820 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=pc0vrb5PLhw'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/estrategia'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx

# Replace estrategia links in line 876
sed -i -E '876 s|onClick=\(\) => window.open\('"'"'https://www.youtube.com/watch\?v=pc0vrb5PLhw'"'"', '"'"'_blank'"'"'\)|onClick={() => window.open('\''https://replit.com/@jaerciob/xGram#/profile/estrategia'\'', '\''_blank'\'')}|' client/src/components/planning/CanvasMarketing.tsx
