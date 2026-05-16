#!/bin/sh
set -eu

mkdir -p "/root/.pi/agent"
cat >"/root/.pi/agent/models.json" <<JSON
{
  "providers": {
    "zai": {
      "name": "Z.AI",
      "baseUrl": "${PI_API_URL%/chat/completions}",
      "apiKey": "$PI_API_KEY",
      "api": "openai-completions",
      "compat": {
        "supportsDeveloperRole": false,
        "thinkingFormat": "zai",
        "zaiToolStream": true
      },
      "models": [
        {
          "id": "$PI_MODEL",
          "name": "$PI_MODEL",
          "reasoning": true,
          "input": ["text"],
          "contextWindow": 200000,
          "maxTokens": 131072
        }
      ]
    }
  }
}
JSON

case "${1:-sdk}" in
  cli)
    shift
    exec pi --model "zai/$PI_MODEL" "$@"
    ;;
  *)
    exec node /app/sdk-demo.mjs "$@"
    ;;
esac
