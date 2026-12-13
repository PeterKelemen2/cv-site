# syntax=docker/dockerfile:1.7
#
# cv-site image: the built site and one small static web server (busybox
# httpd with every other applet left out) on an empty (scratch) base. No
# shell, no package manager, no nginx.
#
# Stages:
#   build    builds the site (Vite)                         -> /app/dist
#   httpd    builds a static busybox that holds only httpd  -> /out/httpd
#   (final)  scratch
#
# The container listens on 8080 and runs as UID 65534 (nobody).

ARG ALPINE_VERSION=3.24
ARG NODE_VERSION=22

# ---------------------------------------------------------------------------
# build: the Vue/Vite site. Vite and Tailwind are devDependencies, so the
# install keeps them.
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# ---------------------------------------------------------------------------
# httpd: busybox from source, configured from "allnoconfig" (every applet
# and feature off), then with only httpd and the features below turned on,
# linked statically against musl. The result is one file of about 180 kB.
#
# Features on: Range requests, ETag and Last-Modified (so browsers revalidate
# with 304s), the Date header. Off: CGI, auth, proxy, setuid, IP ACLs.
#
# Checksum: to bump the version, take the new checksum from
# https://busybox.net/downloads/busybox-X.Y.Z.tar.bz2.sha256 and check that
# it matches the downloaded tarball.
# ---------------------------------------------------------------------------
FROM alpine:${ALPINE_VERSION} AS httpd
ARG BUSYBOX_VERSION=1.38.0
ARG BUSYBOX_SHA256=34f9ea6ff8636f2c9241153b9114eefa9e65674a45318ae1ef95bb5f31c53bb2
RUN apk add --no-cache build-base curl linux-headers perl
WORKDIR /src
RUN <<'EOF'
set -eu
curl -fsSL -o busybox.tar.bz2 \
    "https://busybox.net/downloads/busybox-${BUSYBOX_VERSION}.tar.bz2"
echo "${BUSYBOX_SHA256}  busybox.tar.bz2" | sha256sum -c -
tar xjf busybox.tar.bz2 --strip-components=1
make allnoconfig >/dev/null
for opt in STATIC HTTPD FEATURE_HTTPD_RANGES FEATURE_HTTPD_ETAG \
           FEATURE_HTTPD_LAST_MODIFIED FEATURE_HTTPD_DATE; do
    sed -i "s/^# CONFIG_${opt} is not set\$/CONFIG_${opt}=y/" .config
    grep -qx "CONFIG_${opt}=y" .config
done
# Answer the new questions the enabled options raise with their defaults
# (port 80; the container passes -p 8080 anyway).
yes '' | make oldconfig >/dev/null
make -j"$(nproc)"
mkdir -p /out
cp busybox /out/httpd
strip /out/httpd
cp LICENSE /out/LICENSE
EOF
# MIME types that busybox httpd doesn't know. It already maps .html, .css,
# .js, .svg, .png, .jpg, .gif and .txt; the rest are sent as
# application/octet-stream.
COPY <<'EOF' /out/httpd.conf
.ico:image/x-icon
.pdf:application/pdf
.webp:image/webp
.woff2:font/woff2
.json:application/json
.xml:application/xml
.webmanifest:application/manifest+json
EOF

# ---------------------------------------------------------------------------
# Runtime: scratch.
# ---------------------------------------------------------------------------
FROM scratch
LABEL org.opencontainers.image.title="cv-site" \
      org.opencontainers.image.description="Personal portfolio site for petidev.hu" \
      org.opencontainers.image.source="https://github.com/PeterKelemen2/cv-site"

COPY --from=httpd /out/httpd /httpd
COPY --from=httpd /out/httpd.conf /etc/httpd.conf
COPY --from=httpd /out/LICENSE /usr/share/licenses/busybox/LICENSE
COPY --from=build /app/dist/ /www/

USER 65534:65534
EXPOSE 8080

# -f: stay in the foreground. -v: log each request to stderr (docker logs).
ENTRYPOINT ["/httpd", "-f", "-v", "-p", "8080", "-h", "/www", "-c", "/etc/httpd.conf"]
