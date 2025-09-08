# bento-service

This service syncs the users chat input with the db and simultaneously sends the input to ollama. Afterwards it sends back the response given by ollama and syncs it with the db as well

## Setup

1. cd into /bento-docker
2. run `docker build -t bento-consumer-service`

## Info

- If the machine running this is on the slower side (gpu wise), I advise to increase the http_server timeout as well as the timeout for http going to the service under `http://ollama:8080` in `bento_config.yaml`.

  Otherwise the webpage might receive a http timeout because the bento service ends the connecion after the default 60s wait set in the timeout variable.
