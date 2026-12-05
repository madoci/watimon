#!/bin/bash

MODE="$1"

function readEnvFile () {
    set -a
    source "$1"
    set +a
}

readEnvFile .env

if [[ "$MODE" = "staging" ]]; then
    readEnvFile .env.staging
else
    readEnvFile .env.production
fi

HTML_DIRECTORIES=( "$OUTPUT_DIRECTORY/" ".svelte-kit/output/prerendered/pages/" )
STATICRYPT_TEMPLATE="scripts/staticrypt_template.html"

NODE_ENV="$MODE" npm run build-raw -- --mode "$MODE"

for directory in "${HTML_DIRECTORIES[@]}"
do
    echo "Encrypt HTML files in \"$directory\""
    parent="$(dirname "${directory}")"
    npx staticrypt "$directory" -r -d "$parent" -t "$STATICRYPT_TEMPLATE"
done
