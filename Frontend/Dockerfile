# Build stage
FROM node:18-alpine AS builder
ARG VITE_APP_AUTH_URL
ARG VITE_APP_USER_URL

# expose envs for create-react-app build
ENV VITE_APP_AUTH_URL=$VITE_APP_AUTH_URL
ENV VITE_APP_USER_URL=$VITE_APP_USER_URL

WORKDIR /app
COPY package*.json ./
RUN npm install --production=false
COPY . .
RUN npm run build

# Production stage
FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
