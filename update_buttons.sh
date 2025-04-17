#!/bin/bash

# Backup original file
cp client/src/components/planning/CanvasMarketing.tsx client/src/components/planning/CanvasMarketing.tsx.bak3

# Replace all mercado learn buttons
sed -i 's/onClick={() => window.open(.*)mercado(.*)}/onClick={() => openProfileModal('\''mercado'\'')}/' client/src/components/planning/CanvasMarketing.tsx

# Replace all objetivo learn buttons
sed -i 's/onClick={() => window.open(.*)objetivo(.*)}/onClick={() => openProfileModal('\''objetivo'\'')}/' client/src/components/planning/CanvasMarketing.tsx

# Replace all estrategia learn buttons
sed -i 's/onClick={() => window.open(.*)estrategia(.*)}/onClick={() => openProfileModal('\''estrategia'\'')}/' client/src/components/planning/CanvasMarketing.tsx

