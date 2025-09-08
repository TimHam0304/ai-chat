# Ollama docker

## setup

1. open terminal and cd into /ollama-docker

2. build the ollama docker image `docker build -t ollamachatimage .`

## notes about requirements

This build uses deepseek-r1:7b (7 billion distill model). It needs at least 5-10 GB of VRAM to run.

If you want to run this project just as a proof of concept go into the ollama-entrypoint.sh file and replace "deepseek-r1:7b" with "deepseek-r1:1.5b".

This uses the smallest 1.5b parameter model and should be able to run on weaker hardware. The responses will be a worse though.

## notes other

deleting the image can be done with `docker image rm` or with Docker Desktop
