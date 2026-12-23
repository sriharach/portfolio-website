FROM node:22.23.4-alpine AS builder

WORKDIR /app

RUN corepack enable

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .

ARG ENDPOINT

ENV SERVICE_ID=service_e1947pe \
    TEMPLATE_ID=template_jzxfh5c \
    PUBLIC_KEY=6EqWYGDdFv09n5yew \
    WISDOM_DOMAIN=https://www.sriharach-lab.app/construction \
    WISDOM_MANAGEMENT_DOMAIN=https://www.sriharach-lab.app/construction-backoffice \
    IMAGE_CONVERTER_DOMAIN=https://image-converter-wheat.vercel.app \
    OPEN_API_DOMAIN=https://open-api-management.allkons.com \
    SLIP_CHECK_DOMAIN=https://www.sriharach-lab.app/slip-check \
    URL_LINKEDIN=https://www.linkedin.com/in/sriharach-promruksa-71a9b628a \
    URL_GITHUB=https://github.com/sriharach \
    ENDPOINT=${ENDPOINT}

RUN yarn build

FROM node:22.23.4-alpine
WORKDIR /app

COPY --from=builder --chown=root:root /app/public/ ./public
COPY --from=builder --chown=root:root /app/.next/standalone ./
COPY --from=builder --chown=root:root /app/.next/static ./.next/static

CMD ["node", "server.js"]