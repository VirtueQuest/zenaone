-- Optional production Postgres schema (Supabase)
-- Run in Supabase SQL editor if you prefer Postgres over EdgeOne KV.

create table if not exists site_content (
  id text primary key default 'main',
  version int not null default 1,
  updated_at timestamptz not null default now(),
  hero jsonb not null,
  technicians jsonb not null
);

-- Seed
insert into site_content (id, hero, technicians)
values (
  'main',
  '{
    "badge": {"en": "Massage & Spa booking, 24/7", "zh": "全天候按摩与水疗预约", "vi": "Đặt lịch Massage & Spa, 24/7"},
    "title": {"en": "Book professional massage & spa, right at home", "zh": "在家即可预约专业按摩与水疗", "vi": "Đặt lịch massage & spa chuyên nghiệp, ngay tại nhà"},
    "description": {"en": "Zena connects you with verified therapists.", "zh": "Zena 为您连接经过认证的技师。", "vi": "Zena kết nối bạn với kỹ thuật viên đã xác minh."},
    "rating": "4.9",
    "bookings": "500K+"
  }'::jsonb,
  '[]'::jsonb
)
on conflict (id) do nothing;

-- Public read
alter table site_content enable row level security;

create policy "Public read site_content"
  on site_content for select
  using (true);

-- Writes only via service role / edge function (no anon write policy)
