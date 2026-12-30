
alter table public.profiles
add column if not exists skills text[] not null default '{}',
add column if not exists website_url text,
add column if not exists github_url text,
add column if not exists linkedin_url text,
add column if not exists instagram_url text,
add column if not exists x_url text;

alter table public.profiles
drop constraint if exists profiles_skills_limit;

alter table public.profiles
add constraint profiles_skills_limit
check (cardinality(skills) <= 20);

alter table public.profiles
drop constraint if exists profiles_website_url_length;

alter table public.profiles
add constraint profiles_website_url_length
check (website_url is null or char_length(website_url) <= 255);

alter table public.profiles
drop constraint if exists profiles_github_url_length;

alter table public.profiles
add constraint profiles_github_url_length
check (github_url is null or char_length(github_url) <= 255);

alter table public.profiles
drop constraint if exists profiles_linkedin_url_length;

alter table public.profiles
add constraint profiles_linkedin_url_length
check (linkedin_url is null or char_length(linkedin_url) <= 255);

alter table public.profiles
drop constraint if exists profiles_instagram_url_length;

alter table public.profiles
add constraint profiles_instagram_url_length
check (instagram_url is null or char_length(instagram_url) <= 255);

alter table public.profiles
drop constraint if exists profiles_x_url_length;

alter table public.profiles
add constraint profiles_x_url_length
check (x_url is null or char_length(x_url) <= 255);
