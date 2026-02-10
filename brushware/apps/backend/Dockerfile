# Stage 1: Build the application
FROM node:20 AS Base
WORKDIR /app

# Copy the rest of the application source code
COPY ./package*.json ./
RUN npm install

COPY . .

# RUN npm run test

RUN npm run build

FROM node:20-alpine
ENV NODE_ENV=production
ENV PORT=3001
WORKDIR /app

# Copy only the necessary files and directories from the previous stage

COPY --from=Base /app/package*.json ./
COPY --from=Base /app/dist ./dist
RUN mkdir ./upload

RUN npm ci --omit=dev

EXPOSE 3001

# Specify the command to start the application (modify as needed)
CMD ["npm", "run", "start"]
