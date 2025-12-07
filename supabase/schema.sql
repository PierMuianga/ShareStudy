create table roles (
  id serial primary key,
  name text not null unique
);

create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  role integer references roles(id),
  language text default 'en',
  avatar text,
  created_at timestamptz default now()
);

create table subjects (
  id serial primary key,
  name text not null
);

create table topics (
  id serial primary key,
  subject_id integer references subjects(id) on delete cascade,
  name text not null
);

create table matrices (
  id serial primary key,
  uploader_id uuid references users(id),
  subject_id integer references subjects(id),
  file_url text,
  created_at timestamptz default now()
);

create table question_templates (
  id serial primary key,
  subject_id integer references subjects(id),
  type text not null,
  template_text text not null,
  difficulty integer not null
);

create table questions (
  id serial primary key,
  template_id integer references question_templates(id),
  generated_data jsonb not null,
  created_at timestamptz default now()
);

create table attempts (
  id serial primary key,
  user_id uuid references users(id),
  question_id integer references questions(id),
  correct boolean,
  time_taken integer,
  created_at timestamptz default now()
);

create table results (
  id serial primary key,
  user_id uuid references users(id),
  subject_id integer references subjects(id),
  score numeric,
  created_at timestamptz default now()
);

create table xp_log (
  id serial primary key,
  user_id uuid references users(id),
  xp_gained integer not null,
  reason text,
  created_at timestamptz default now()
);

create table ranks (
  id serial primary key,
  name text not null,
  min_xp integer not null
);

create table leaderboards (
  id serial primary key,
  category text not null,
  user_id uuid references users(id),
  score numeric not null,
  updated_at timestamptz default now()
);

create table weak_topics (
  id serial primary key,
  user_id uuid references users(id),
  topic_id integer references topics(id),
  created_at timestamptz default now()
);

create table matches (
  id serial primary key,
  mode text not null,
  player1 uuid references users(id),
  player2 uuid references users(id),
  winner uuid references users(id),
  created_at timestamptz default now()
);

create table language_packs (
  id serial primary key,
  language text not null,
  key text not null,
  value text not null
);
