# Cloudflare Sandbox base image. Keep this tag in sync with the
# @cloudflare/sandbox version in package.json.
FROM docker.io/cloudflare/sandbox:0.12.2

# Add extra runtime dependencies here if your commands need them, e.g.:
# RUN pip install requests
# RUN npm install -g typescript

# Required for local dev port exposure.
EXPOSE 3000
