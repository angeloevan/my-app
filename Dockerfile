FROM node:25.9.0-alpine3.22

RUN apk upgrade

WORKDIR /app

COPY . .

RUN npm install

CMD [ "node", "index.js" ]
