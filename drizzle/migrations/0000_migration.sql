CREATE TABLE public.project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  state text,
  client_type text NOT NULL,
  service text NOT NULL,
  project_type text,
  description text NOT NULL,
  attachment_path text,
  attachment_name text,
  consent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'new'
);
GRANT ALL ON public.project_inquiries TO service_role;
ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.client_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  email text NOT NULL,
  client_type text NOT NULL,
  project_type text,
  message text NOT NULL,
  permission_to_publish boolean NOT NULL DEFAULT false,
  approved boolean NOT NULL DEFAULT false
);
GRANT ALL ON public.client_feedback TO service_role;
ALTER TABLE public.client_feedback ENABLE ROW LEVEL SECURITY;