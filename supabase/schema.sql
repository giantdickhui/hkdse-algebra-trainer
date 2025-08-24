create table topics (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name_en text,
  name_zh text,
  blurb_en text,
  blurb_zh text
);

create table items (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid references topics(id),
  difficulty int check (difficulty between 1 and 5),
  stem_en text,
  stem_zh text,
  options_en text[],
  options_zh text[],
  answer_index int,
  explanation_en text,
  explanation_zh text
);

create table attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  item_id uuid references items(id),
  correct boolean,
  created_at timestamp default now()
);
