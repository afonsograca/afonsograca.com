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
RUN deno install --frozen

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

# Common Deno environment variables https://docs.deno.com/runtime/reference/docker/#environment-variables
ENV LD_LIBRARY_PATH="/usr/local/lib"
ENV DENO_USE_CGROUPS=1
ENV DENO_DIR=/deno-dir/
ENV DENO_INSTALL_ROOT=/usr/local
ENV PATH=${DENO_INSTALL_ROOT}/bin:${PATH}
ENV DENO_NO_UPDATE_CHECK=1
ENV DENO_NO_PROMPT=1

ARG DENO_VERSION
ENV DENO_VERSION=${DENO_VERSION}
COPY --from=bin /deno /bin/deno

WORKDIR /app

# Set permissions for the app directory
RUN chown deno:deno /app

# Copy the built application
COPY --from=builder --chown=deno:deno /app/.deno-deploy/ /app/.deno-deploy/
COPY --from=builder --chown=deno:deno /app/deno.jsonc /app/deno.lock ./
COPY --from=builder --chown=deno:deno /deno-dir/ /deno-dir/

USER deno
EXPOSE 8000

ENTRYPOINT ["/bin/deno"]
CMD ["run", "--allow-sys", "--allow-net", "--allow-env", "--allow-read", "./.deno-deploy/server.ts"]
