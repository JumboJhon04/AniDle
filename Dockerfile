FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN --mount=type=secret,id=ca if [ -f /run/secrets/ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca; fi; npm ci --no-audit
COPY . .
RUN npm test && npm run build && npm prune --omit=dev --offline

FROM node:24-bookworm-slim
WORKDIR /app
COPY --chown=node:node --from=build /app/node_modules ./node_modules
COPY --chown=node:node --from=build /app/dist ./dist
COPY --chown=node:node api ./api
COPY --chown=node:node package.json server.ts daily.ts game.ts trivia.ts additions.ts expansion.ts ./
USER node
EXPOSE 3000
CMD ["node", "server.ts"]
