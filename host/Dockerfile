# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Build arguments for Module Federation
ARG VITE_REMOTE_HOST=localhost
ARG VITE_REMOTE_PORT=5174

# Set environment variables for build
ENV VITE_REMOTE_HOST=$VITE_REMOTE_HOST
ENV VITE_REMOTE_PORT=$VITE_REMOTE_PORT

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM nginx:alpine

# Install wget for health checks
RUN apk add --no-cache wget

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

