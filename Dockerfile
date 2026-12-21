FROM node:24-alpine
WORKDIR /app
COPY race-server/package.json race-server/package-lock.json ./race-server/
RUN npm --prefix race-server ci --omit=dev
COPY index.html quiz*.js quiz*.css quiz*.svg ./
COPY vendor ./vendor
COPY race-server/engine.cjs race-server/server.cjs race-server/tournament.cjs ./race-server/
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
USER node
EXPOSE 8080
CMD ["node", "race-server/server.cjs"]
