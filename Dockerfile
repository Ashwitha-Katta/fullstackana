FROM node:18-alpine

WORKDIR /app

# Copy root package files
COPY package.json package-lock.json* ./

# Install root dependencies
RUN npm install

# Copy backend
COPY backend ./backend

# Install backend dependencies
WORKDIR /app/backend
RUN npm install

# Copy frontend
WORKDIR /app
COPY frontend ./frontend

# Install frontend dependencies and build
WORKDIR /app/frontend
RUN npm install && npm run build

# Move build to backend for serving
RUN mv dist ../backend/public

WORKDIR /app/backend

EXPOSE 5000

CMD ["node", "server.js"]
