# Supabase Docker

based on the minimal Docker Compose setup for self-hosting Supabase from the [supabase repository](https://github.com/supabase/supabase/tree/master/docker)

## setup

1. change .env.example file name to .env

2. open terminal and cd into /supabase-docker

3. run `docker compose pull`

4. run `docker compose up -d`

5. supabase dashborad can now be found under: localhost:8000

6. for simplicity reason I kept the default pw and user

   username: supabase
   pw: this_password_is_insecure_and_should_be_updated

## error handling

1. while trying this out for the first time (on windows) the pooler service kept crashing because of "unexpected token: carriage return"

   if that happens oppen the file pooler.exs in /docker/volumes/pooler with vscode

   in the bottom right click on "Select end of line sequence" and change it to "LF"

2. I advice on opening the dashborad in a private browser window. If you input wrong login data the kong service will deny entry until everything is reset. At that point simply close and open a new private browser instance
