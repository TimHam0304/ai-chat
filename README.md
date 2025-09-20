# AI-Chat

a fullstack ai-chat webapp build with supabase, next.js and ollama

## Overview

### Description

This Project is a self-hosted full-stack application for interacting with large language models (LLMs).

Outside of writing with the LLM it provides:

- User registration and authentication
- Persistent conversation history stored in a database
- A multilingual user interface (English/German)
- Light and dark mode support

## Hardware Requirements

This project uses the Deepseek-r1:7b model (7B parameters), which requires 5–10 GB of VRAM.

If you’re running this as a proof of concept or on lower-end hardware:

1. Open `/ollama-docker/ollama-entrypoint.sh`

2. Replace `deepseek-r1:7b` with `deepseek-r1:1.5b`

This uses the smaller 1.5B model, which runs on weaker machines but produces lower-quality responses.

## Setup

To set up the project, follow the installation steps in each directory:

1. `/ollama-docker` - LLM setup
2. `/bento-docker` - stream processor setup
3. `/supabase-docker` - database and auth setup
4. wait for the ollama container to finish downloading the model. The download progress can be seen via the console of the ollama container.
5. `/nextjs-frontend` - web frontend setup

## Architecture Overview

The diagram below shows the message flow for chat functionality.

For a full Supabase architecture reference, see: <https://supabase.com>

![Architecture](./docs/architecture.png)

### Message flow

1. A user sends a chat message in the web app.
2. The message passes through the Kong API Gateway via the `/bento` endpoint.
3. The Bento service synchronizes the chat with both the LLM and the database:
   - The user’s message is sent to PostgREST to sync with the db
   - The user’s message is sent to the LLM service
   - The LLM response is sent to PostgREST to sync with the db
   - The LLM response is returned to the user inside the response body

## notes

- `ENABLE_EMAIL_AUTOCONFIRM` has been set to true in the supabase config (no email service has been included in this setup)
  - Use any dummy email (e.g. `test@test.de`) for testing.
- The Edit Account page works but is not styled.
- Chat input behavior:
  - `SHIFT + ENTER` = line break
  - `ENTER` = submit input
- Chat history in the sidebar updates only after a manual refresh or page switch at the current moment.
- Model knowledge cutoff: Summer 2024
- All database tables use Row Level Security (RLS) - users can only access and edit their own data.

### Links to important technologies used in this project

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Bento Stream Processor](https://warpstreamlabs.github.io/bento/)\*
- [Ollama](https://ollama.com/)
  - using: [Deepseek-r1](https://ollama.com/library/deepseek-r1)

\* Bento is an open-source fork of Benthos. The original project was acquired by Red Panda, which is why this fork is used.

## Screenshots of the web app

### Chat Page

#### English + dark mode

![image 1](./docs/Image1.png)

#### german + light mode

![image 2](./docs/Image2.png)

### Landing Page

#### german + light mode landing page

![image 3](./docs/Image3.png)

#### english + dark mode landing page

![image 4](./docs/Image4.png)
