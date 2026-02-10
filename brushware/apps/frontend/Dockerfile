
# FROM node:lts AS build

# WORKDIR /app

# COPY package*.json ./
# RUN npm install

# COPY . .

# ARG API_BASE_URL
# ENV REACT_APP_API_BASE_URL=$API_BASE_URL
# ENV PORT=3000
# ENV NODE_OPTIONS=--max_old_space_size=4096

# RUN npm run build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf

COPY build /usr/share/nginx/html

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]