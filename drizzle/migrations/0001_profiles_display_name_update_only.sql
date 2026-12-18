REVOKE UPDATE ON TABLE public.profiles FROM authenticated;
--> statement-breakpoint
GRANT UPDATE (display_name) ON TABLE public.profiles TO authenticated;
