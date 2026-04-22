# Use a small Node.js image.
FROM node:20-alpine

# Set the working folder inside the container.
WORKDIR /app

# Copy package files and install dependencies.
COPY package*.json ./
RUN npm install --omit=dev

# Copy the application source code.
COPY src ./src

# Expose the internal data-service port.
EXPOSE 8081

# Start the data service.
CMD ["npm", "start"]
