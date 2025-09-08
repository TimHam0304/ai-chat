-- ----------------------------------------------------------------------
-- CREATE EXTENSIONs
-- ----------------------------------------------------------------------
create extension if not exists pgcrypto; -- required for gen_random_uuid()

-- ----------------------------------------------------------------------
-- CREATE TABLEs
-- ----------------------------------------------------------------------

create table public.profiles (
  id uuid references auth.users on delete cascade not null,
  username text not null,
  created_at timestamp with time zone,
  updated_at timestamp with time zone,

  primary key (id),
  constraint username_length check (char_length(username) >= 1)
);

create table public.conversations (
id uuid primary key default gen_random_uuid(),
chat_name text not null,
user_id uuid references auth.users on delete cascade not null,
created_at timestamp with time zone,
updated_at timestamp with time zone
);


create table public.messages (
id bigint generated always as identity primary key,
conversation_id uuid references public.conversations on delete cascade not null,
sender_id uuid references auth.users,
content text not null,
think_duration bigint,
created_at timestamp with time zone,
updated_at timestamp with time zone
);

-- ----------------------------------------------------------------------
-- ENABLE RLS
-- ----------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

-- ----------------------------------------------------------------------
-- CREATE POLICIES
-- ----------------------------------------------------------------------

-- profiles
create policy "Users can view their own profile."
  on profiles for select
  using ( (select auth.uid()) = id );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( (select auth.uid()) = id );

create policy "Users can update own profile."
  on profiles for update
  using ( (select auth.uid()) = id );

create policy "Users can view their own conversations."
on conversations for select
using ( (select auth.uid()) = user_id );

-- conversations
create policy "Users can insert their own conversations."
on conversations for insert
with check ( (select auth.uid()) = user_id );


create policy "Users can update their own conversations."
on conversations for update
using ( (select auth.uid()) = user_id );


create policy "Users can delete their own conversations."
on conversations for delete
using ( (select auth.uid()) = user_id );

-- messages

create policy "Users can read messages from their own conversations."
on messages for select
using (
  exists (
    select 1
    from conversations c
    where c.id = messages.conversation_id
      and c.user_id = (select auth.uid())
  )
);

create policy "Users can insert messages in their own conversations."
on messages for insert
with check (
  exists (
    select 1 
    from conversations c
    where c.id = messages.conversation_id
      and c.user_id = (select auth.uid())
  )
);

-- This trigger automatically creates a profile entry when a new user signs up via Supabase Auth.
-- ----------------------------------------------------------------------
-- CREATE FUNCTIONs
-- ----------------------------------------------------------------------

create function public.handle_new_user()
returns trigger
set search_path = ''as $$
begin
  insert into public.profiles (id, username)
  values (new.id, new.raw_user_meta_data->>'username');
  return new;
end;
$$ language plpgsql security definer;

create function public.created_at_time()
returns trigger
set search_path = ''as $$
begin
  new.created_at = now();
RETURN new;
end;
$$ language 'plpgsql';

create function public.updated_at_time()
returns trigger
set search_path = ''as $$
begin
  new.updated_at = now();
return new;
end;
$$ language 'plpgsql';

-- ----------------------------------------------------------------------
-- CREATE TRIGGERs
-- ----------------------------------------------------------------------

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create trigger updated_trigger
  before update on public.profiles
  for each row
  execute procedure public.updated_at_time();

create trigger created_at_trigger
  before insert on public.profiles
  for each row
  execute procedure  public.created_at_time();

create trigger created_at_trigger_conversations
  before insert on public.conversations
  for each row execute procedure public.created_at_time();

create trigger updated_trigger_conversations
  before update on public.conversations
  for each row
  execute procedure public.updated_at_time();

create trigger created_at_trigger_messages
  before insert on public.messages
  for each row execute
  procedure public.created_at_time();

create trigger updated_trigger_messages
  before update on public.messages
  for each row
  execute procedure public.updated_at_time();

-- Set up Realtime
begin;
  drop publication if exists supabase_realtime;
  create publication supabase_realtime;
commit;
alter publication supabase_realtime add table public.profiles;
