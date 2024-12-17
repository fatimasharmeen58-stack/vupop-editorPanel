
FROM node:22-alpine AS build

# Set build-time environment variables
ARG VITE_API_URL
ARG VITE_GOOGLE_MAPS_API

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and package-lock.json (or yarn.lock) to install dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Pass the environment variables to the build process
RUN VITE_API_URL=$VITE_API_URL VITE_GOOGLE_MAPS_API=$VITE_GOOGLE_MAPS_API npm run build

# Step 2: Serve the Vite app using a static server (nginx)
FROM nginx:alpine

# Expose port 3001
EXPOSE 3001

# Copy the build folder from the previous step to the nginx HTML directory
COPY --from=build /app/dist /usr/share/nginx/html

# Modify the nginx configuration to listen on port 3000
COPY nginx.conf /etc/nginx/nginx.conf

# Start nginx when the container runs
CMD ["nginx", "-g", "daemon off;"]
