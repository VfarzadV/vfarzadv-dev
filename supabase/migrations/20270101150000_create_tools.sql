create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  badge text not null default '',
  tool_key text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.tools enable row level security;
grant select on public.tools to anon, authenticated;
grant insert, update, delete on public.tools to authenticated;

drop policy if exists "public_read_published_tools" on public.tools;
create policy "public_read_published_tools"
on public.tools for select to anon, authenticated
using (status = 'published');

drop policy if exists "admin_manage_tools_1f37ee27" on public.tools;
create policy "admin_manage_tools_1f37ee27"
on public.tools for all to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

create index if not exists tools_status_sort_idx
on public.tools (status, sort_order asc);

create or replace function public.set_tools_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists tools_updated_at on public.tools;
create trigger tools_updated_at
before update on public.tools
for each row execute function public.set_tools_updated_at();

insert into public.tools (slug, title, subtitle, description, badge, tool_key, status, sort_order)
values
('json-to-typescript', 'JSON to TypeScript', 'Formatter & Interface Generator', 'اعتبارسنجی و فرمت‌دهی JSON و تولید خودکار Interfaceهای تمیز TypeScript.', 'TypeScript', 'json-to-typescript', 'published', 1),
('glass-shadow-generator', 'Glass & Shadow Generator', 'Tailwind CSS Surface Builder', 'تنظیم شفافیت، Blur و سایه چندلایه با پیش‌نمایش زنده و خروجی آماده Tailwind.', 'Tailwind UI', 'glass-shadow-generator', 'published', 2),
('meta-og-preview', 'Meta & Open Graph Preview', 'Search & Social Card Inspector', 'پیش‌نمایش نحوه نمایش لینک در گوگل، تلگرام و X به همراه تگ‌های Meta و Open Graph.', 'Technical SEO', 'meta-og-preview', 'published', 3),
('code-playground', 'Code Playground', 'Live HTML, CSS & JS Runner', 'محیط تست سریع کدهای HTML، CSS و JavaScript در مرورگر با iframe ایزوله.', 'Sandbox', 'code-playground', 'published', 4),
('css-layout-builder', 'CSS Grid & Flexbox Builder', 'Visual CSS Layout Generator', 'چیدمان Grid یا Flexbox را تنظیم کنید، پیش‌نمایش بگیرید و CSS آماده کپی کنید.', 'CSS Layout', 'css-layout-builder', 'published', 5),
('css-gradient-generator', 'CSS Gradient Generator', 'Live Gradient Preview', 'رنگ‌ها و زاویهٔ گرادیان را تنظیم کنید و کد CSS آن را دریافت کنید.', 'CSS', 'css-gradient-generator', 'published', 6),
('color-contrast-checker', 'Color Contrast Checker', 'WCAG Contrast Checker', 'کنتراست متن و پس‌زمینه را بررسی کنید و نتیجهٔ استانداردهای WCAG را ببینید.', 'Accessibility', 'color-contrast-checker', 'published', 7),
('css-clamp-generator', 'CSS Clamp Generator', 'Fluid Typography & Spacing', 'برای تایپوگرافی و فاصله‌گذاری واکنش‌گرا، مقدارهای CSS clamp() بسازید.', 'Responsive CSS', 'css-clamp-generator', 'published', 8)
on conflict (slug) do nothing;
