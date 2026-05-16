# Testing Pi SDK in a Docker container

Clone source in a folder and build the Docker image:
```bash
git clone --branch=v0.74.0 git@github.com:earendil-works/pi.git
docker compose build
```

Run the SDK demo interactively:

```bash
docker compose run --rm pi
```

Run one SDK prompt non-interactively:

```bash
echo 'Say hi.\nexit' | docker compose run --rm pi
```

Run the interactive CLI instead of the SDK demo:

```bash
docker compose run --rm pi cli
```

## SDK Docs

- [Local SDK docs](pi/packages/coding-agent/docs/sdk.md)
- [GitHub SDK docs](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/sdk.md)
- [Published SDK docs](https://pi.dev/docs/latest/sdk)
