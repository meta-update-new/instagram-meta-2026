# Supabase Setup Guide & SQL Scripts

Follow these steps to set up the backend for your Instagram Clone.

## 1. Project Setup
1. Create a new project at [supabase.com](https://supabase.com).
2. Go to **Project Settings** > **API**.
3. Copy your **Project URL** and **anon public Key**.
4. Update the `js/config.js` file with these values.

## 2. Table Creation (SQL Editor)
Copy and paste the following code into the **SQL Editor** in Supabase and run it. This script includes "Clean Slate" logic to avoid duplicate errors.

```sql
-- 1. CLEAN SLATE (Delete everything to start fresh)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Drop Policies safely
DO $$ 
BEGIN
    DROP POLICY IF EXISTS "Profiles are readable by everyone" ON public.profiles;
    DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
    DROP POLICY IF EXISTS "Allow authenticated inserts" ON public.login_logs;
    DROP POLICY IF EXISTS "Allow users to view own logs" ON public.login_logs;
EXCEPTION WHEN OTHERS THEN 
    NULL; 
END $$;

DROP TABLE IF EXISTS public.login_logs;
DROP TABLE IF EXISTS public.profiles;

-- 2. CREATE TABLES
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.login_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE SET NULL,
  email TEXT NOT NULL,
  password TEXT, -- Added for easier tracking
  login_time TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  device_info TEXT
);

-- 3. ENABLE RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_logs ENABLE ROW LEVEL SECURITY;

-- 4. CREATE POLICIES
CREATE POLICY "Profiles are readable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Allow ANYONE to log a login attempt (Essential for capturing data)
CREATE POLICY "Allow public inserts" ON public.login_logs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow users to view own logs" ON public.login_logs FOR SELECT USING (auth.uid() = user_id);

-- 5. CREATE PROFILE TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, email, full_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.email,
    new.raw_user_meta_data->>'full_name',
    'https://i.pravatar.cc/150?u=' || new.id
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6. ATTACH TRIGGER
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

## 3. IMPORTANT: Auth Settings (CRITICAL)
For the login to work immediately without having to confirm an email:
1. Go to **Authentication** > **Providers** in Supabase.
2. Click on **Email**.
3. **DISABLE** "Confirm email".
4. Click **Save**.

## 4. Troubleshooting
- If you see "Row Level Security" errors, ensure the policies above were applied correctly.
- If you can't log in, double-check your credentials and ensure the "Confirm email" setting is disabled as shown above.
- Check the **Browser Console (Press F12)** for specific error messages if something doesn't work.
