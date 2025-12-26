# Gunakan Node.js resmi
FROM node:18

WORKDIR /app

# Copy file package.json & package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy semua file service
COPY . .

# Expose port
EXPOSE 8000

# Jalankan server
CMD ["node", "server.js"]
