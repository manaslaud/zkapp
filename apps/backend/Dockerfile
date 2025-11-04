FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

# Run migrations before starting dev server
CMD npm run migrate && npm run dev
