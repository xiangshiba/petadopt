-- Create pets table
CREATE TABLE IF NOT EXISTS public.pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    breed TEXT NOT NULL,
    age TEXT NOT NULL,
    gender TEXT NOT NULL,
    location TEXT NOT NULL,
    health TEXT NOT NULL,
    story TEXT,
    "imageUrl" TEXT,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert initial mock data into pets table
INSERT INTO public.pets (id, name, type, breed, age, gender, location, health, story, "imageUrl", tags)
VALUES
    ('11111111-1111-1111-1111-111111111111', 'Max', '狗', '比格犬', '2岁', '公', '上海市浦东新区', '已免疫/绝育', 'Max 是一个充满活力和爱心的小家伙。他在一个寒冷的早晨被我们的志愿者发现，虽然起初有些胆怯，但他很快就展现出了他温柔的天性。他非常喜欢在阳光下打盹，也热爱玩飞盘。Max 对人类非常友好，尤其是对小朋友，他总是能耐心地陪伴他们。他已经准备好迎接一个充满爱的家庭了。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8ADon1mIuMp9_5_o_Ox9jwgdHgk59kj7c5TBZiAPVJ2VKPDb2fjl7RYzm80QRwZZId6mIimCuEGRKcTXcu5KLA8OxIycg8BQJSRDPoQl8w6aMenpm3ISEs-kLkxupyhWctgOlhKq414ogvxVt3tBpPI9tkNlu5zNap8IqBoXuOTWo0UTtPk0yesAo-TUYKiJJMrxD3ZiZw4mkQDRHJv9KlQ_zQFzgUwZNZfkwmaEUY2eYJIpH4yBRW9yIW0jT0DEtumypzKVn', ARRAY['亲人', '活泼', '适应力强']),
    ('22222222-2222-2222-2222-222222222222', 'Luna', '猫', '橘猫', '1.5岁', '母', '北京市朝阳区', '已免疫', 'Luna 是一只性格温柔的小橘猫。她喜欢安静地躺在窗台上晒太阳，对逗猫棒有无法抗拒的喜爱。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdynrifVJtOe8ggmJaEFMj8wgMjbLrv-Ky3CkgbEo5Vx2bbErKQYzip25B87IR1LIH3eBseT_Nh1IUxIhj8BS7LuiCWAJD7sgCWGIeuDABTQ_EEYCHRzYojpF_7o9MxRqpImxbQNsvWLXikTA_LRilUB5PID5su7qtGclG5h-cpeLf9Qrel8n_0fNv-iychaBfyecgNr0dKPA7OuVVwQnJ7ENqhBdxaFWIMMl1F4RyA_TFy9WQJYh9AiAGRo6jrZxXb_oM1Q05', ARRAY['安静', '亲人']),
    ('33333333-3333-3333-3333-333333333333', 'Buddy', '狗', '金毛寻回犬', '3岁', '公', '广州市天河区', '已免疫/绝育', 'Buddy 是个非常快乐的大男孩，热爱户外运动和游泳。他聪明听话，已经掌握了一些基本指令。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0LVcFIdHMJqddDHhfb5TwoJCBQFu2krf4mvg2XAKmg_eMH76SEykNnVqdMnDNRvZRkcdJQvtND1Lekut54y-_xM4rN2DX1-SPBjmqpefGB3PCD0X9uPc_djSbp4-NMgP61vSzreEhxfReikM1DBqZeBmA5ddTk1wghsBYYR_hvdgTkiRPhR82aiF9iLJaPVWqOCp_qYGZhvC9UAmj9_oX0NcUIG0E3eXFDlcNktDnBWlKeZyLnEgwsB7zoQ_ljxjiywDrxgxo', ARRAY['运动健将', '聪明', '需要大空间'])
ON CONFLICT (id) DO NOTHING;

-- Create applications table
CREATE TABLE IF NOT EXISTS public.applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pet_id UUID REFERENCES public.pets(id) ON DELETE CASCADE,
    applicant_name TEXT NOT NULL,
    applicant_email TEXT NOT NULL,
    applicant_phone TEXT NOT NULL,
    experience TEXT NOT NULL,
    housing TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS)
-- For a simple startup, we can allow public read access to pets, and insert access to applications
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access to pets" ON public.pets FOR SELECT USING (true);
CREATE POLICY "Allow public insert to pets" ON public.pets FOR INSERT WITH CHECK (true);

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert to applications" ON public.applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read access to applications" ON public.applications FOR SELECT USING (true);
