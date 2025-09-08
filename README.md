# AI-Chat

a chat bot app build with nextjs, supabase &amp Ollama

## Description

This is a full-stack web app project for
communication with LLMs (self-hosted). Features include
user registration and login, as well as storage of
conversation histories in a database that users can
access at any time. All user interfaces are
multilingual (German/English) and available in light and dark
display modes.

## Setup

1. follow README in /ollama-docker
2. follow README in /bento-docker
3. follow README in /supabase-docker
4. follow README in /nextjs-frontend

## notes

- ENABLE_EMAIL_AUTOCONFIRM has been set to true in the supabase config (for simplicity reasons i did not include an email Service)
  - This means no real email is needed to test this out. Something like `test@test.de` will work
- The edit account page exists and works but is not styled
- The chat input behaves like from gemini and chatgpt
  - `SHIFT + ENER` = line break
  - `ENTER` = submit input
- chat history selection in the sidebar is currently only updaing on manual refresh or page swap
- knowledge cutoff of the models is summer 2024

## Notes about requirements

This build uses deepseek-r1:7b (7 billion distill model). It needs at least 5-10 GB of VRAM to run.

If you want to run this project just as a proof of concept (or on a weeker machine) go into the `/ollama-docker/ollama-entrypoint.sh` file and replace `deepseek-r1:7b` with `deepseek-r1:1.5b`

This uses the smallest 1.5b parameter model and should be able to run on weaker hardware. This will also decrease the quality of the answers

## Images from the web-app

### Chat Page

#### English + dark mode

![image info](./repo-images/image1.png)

#### german + light mode

![image info](./repo-images/image2.png)

### Landing Page

#### german + light mode landing page

![image info](./repo-images/image3.png)

#### english + dark mode landing page

![image info](./repo-images/image4.png)
