FROM node:20-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends gcc libc6-dev clang-format \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY . .

ENV PORT=8787
EXPOSE 8787

CMD ["node", "server.js"]
