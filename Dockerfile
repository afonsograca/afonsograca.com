# Based on https://github.com/denoland/deno_docker/blob/main/alpine.dockerfile
# Build stage
ARG DENO_VERSION=2.6.9
ARG BIN_IMAGE=denoland/deno:bin-${DENO_VERSION}
FROM ${BIN_IMAGE} AS bin

FROM gcr.io/distroless/cc as cc

FROM denoland/deno:${DENO_VERSION} as builder

ENV DENO_DIR=/deno-dir/

WORKDIR /app


# Cache dependencies as a separate layer
COPY deno.jsonc deno.lock ./
RUN deno install

# Copy the rest of the application
COPY . .

# Build the application
RUN deno task build

# Production stage
FROM alpine:latest

# Inspired by https://github.com/dojyorin/deno_docker_image/blob/master/src/alpine.dockerfile
COPY --from=cc --chown=root:root --chmod=755 /lib/*-linux-gnu/* /usr/local/lib/
COPY --from=cc --chown=root:root --chmod=755 /lib/ld-linux-* /lib/

RUN addgroup --gid 1000 deno \
  && adduser --uid 1000 --disabled-password deno --ingroup deno \
  && mkdir /deno-dir/ \
  && chown deno:deno /deno-dir/ \
  && mkdir /lib64 \
  && ln -s /usr/local/lib/ld-linux-* /lib64/

ENV LD_LIBRARY_PATH="/usr/local/lib"
ENV DENO_USE_CGROUPS=1
ENV DENO_DIR /deno-dir/
ENV DENO_INSTALL_ROOT /usr/local

ARG DENO_VERSION
ENV DENO_VERSION=${DENO_VERSION}
COPY --from=bin /deno /bin/deno

WORKDIR /app

COPY --from=builder --chown=deno:deno /app/build build/
COPY --from=builder --chown=deno:deno /app/node_modules node_modules/

USER deno
EXPOSE 8080

ENTRYPOINT ["/bin/deno"]
CMD ["run", "--unstable-bare-node-builtins", "--allow-sys", "--allow-net", "--allow-env", "--allow-read", "./build/index.js"]
