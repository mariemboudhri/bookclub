#!/bin/bash

# Couleurs
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Ì∫Ä LANCEMENT DU BOOK CLUB...${NC}"

# 1. Lancer MongoDB
echo -e "${GREEN}1. D√©marrage de MongoDB...${NC}"
start "" "C:/Program Files/MongoDB/Server/8.2/bin/mongod.exe" --dbpath "C:/data/db" > /dev/null 2>&1 &
sleep 5

# 2. Lancer le backend
echo -e "${GREEN}2. D√©marrage du backend (port 5000)...${NC}"
cd backend
start cmd /c "node server.js"
cd ..

# 3. Lancer le frontend
echo -e "${GREEN}3. D√©marrage du frontend (port 3000)...${NC}"
cd frontend
start cmd /c "npm start"
cd ..

echo -e "${GREEN}Ìæâ TOUT EST LANC√â !${NC}"
echo -e "${YELLOW}Ìºê Ouvre ton navigateur : http://localhost:3000${NC}"
