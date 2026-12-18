REVOKE SELECT, INSERT, UPDATE ON TABLE public.profiles FROM authenticated;
--> statement-breakpoint
GRANT SELECT (user_id, display_name) ON TABLE public.profiles TO authenticated;
--> statement-breakpoint
GRANT INSERT (user_id, display_name) ON TABLE public.profiles TO authenticated;
--> statement-breakpoint
GRANT UPDATE (display_name) ON TABLE public.profiles TO authenticated;
