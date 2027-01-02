import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AccountPage from "./AccountPage";

vi.mock("./AccountAsciiStage", () => ({ AccountAsciiStage: () => null }));
const getSupabase = vi.fn();
vi.mock("@/lib/supabase", () => ({ getSupabase: () => getSupabase() }));

type FakeSession = { user: { id: string; email: string; user_metadata: Record<string, unknown> } } | null;
function fakeClient(session: FakeSession, savedName: string | null = null) {
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const client = {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session } }),
      onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
      signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
      signInWithOtp: vi.fn().mockResolvedValue({ error: null }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
      updateUser: vi.fn().mockResolvedValue({ data: { user: session?.user ?? null }, error: null }),
    },
    from: vi.fn().mockReturnValue({
      select: () => ({ eq: () => ({ maybeSingle: () => Promise.resolve({ data: savedName === null ? null : { display_name: savedName }, error: null }) }) }),
      upsert,
    }),
  };
  return { client, upsert };
}
beforeEach(() => {
  getSupabase.mockReset();
  vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "test-turnstile-site-key");
  window.turnstile = {
    render: vi.fn((_container, options) => {
      options.callback("test-captcha-token");
      return "test-widget";
    }),
    reset: vi.fn(),
    remove: vi.fn(),
  };
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  delete window.turnstile;
});

describe("AccountPage", () => {

  it("shows a recoverable error when the session check fails", async () => {
    const { client } = fakeClient(null);
    client.auth.getSession.mockRejectedValueOnce(new Error("network unavailable"));
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    expect(await screen.findByText("We could not load your account.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  });
  it("does not remain stuck when the session check never resolves", async () => {
    vi.useFakeTimers();
    try {
      const { client } = fakeClient(null);
      client.auth.getSession.mockReturnValueOnce(new Promise(() => {}));
      getSupabase.mockReturnValue(client);
      render(<AccountPage />);
      await act(async () => { await vi.advanceTimersByTimeAsync(8_000); });
      expect(screen.getByText("We could not load your account.")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
  it("shows a safe message when sending a magic link rejects", async () => {
    const { client } = fakeClient(null);
    client.auth.signInWithOtp.mockRejectedValueOnce(new Error("network unavailable"));
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    fireEvent.change(await screen.findByLabelText("Email"), { target: { value: "jane@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /^login$/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent("We could not send the link.");
  });
  it("keeps the exact Cutora login structure visible without Supabase configuration", async () => {
    getSupabase.mockReturnValue(null);
    render(<AccountPage />);
    expect(await screen.findByText("Welcome Back!")).toBeTruthy();
    expect(screen.getByLabelText("Email")).toBeTruthy();
    expect(screen.getByLabelText("Password")).toBeTruthy();
    expect(screen.getByText("Remember Me")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Forgot Password?" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /^login$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /continue with google/i })).toBeTruthy();
  });
  it("offers Google sign-in when configured", async () => {
    const { client } = fakeClient(null);
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    fireEvent.click(await screen.findByRole("button", { name: /continue with google/i }));
    await waitFor(() => expect(client.auth.signInWithOAuth).toHaveBeenCalledWith(expect.objectContaining({ provider: "google" })));
  });
  it("opens a real signup mode and requests account creation", async () => {
    const { client } = fakeClient(null);
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    fireEvent.click(await screen.findByRole("link", { name: "Sign up here" }));
    expect(await screen.findByRole("heading", { name: "Create your account" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Create account" })).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "new@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    await waitFor(() => expect(client.auth.signInWithOtp).toHaveBeenCalledWith(expect.objectContaining({
      email: "new@example.com",
      options: expect.objectContaining({ shouldCreateUser: true }),
    })));
  });
  it("validates email and sends a magic link", async () => {
    const { client } = fakeClient(null);
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    const input = await screen.findByLabelText("Email");
    fireEvent.change(input, { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: /^login$/i }));
    expect((await screen.findByRole("alert")).textContent).toMatch(/valid email/i);
    expect(client.auth.signInWithOtp).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: " Jane@Example.com " } });
    fireEvent.click(screen.getByRole("button", { name: /^login$/i }));
    await waitFor(() => expect(client.auth.signInWithOtp).toHaveBeenCalledWith(expect.objectContaining({ email: "jane@example.com", options: expect.objectContaining({ captchaToken: "test-captcha-token" }) })));
    expect(await screen.findByText(/check jane@example.com/i)).toBeTruthy();
  });
  it("keeps email sign-in disabled until a Turnstile site key is configured", async () => {
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "");
    delete window.turnstile;
    const { client } = fakeClient(null);
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    expect(screen.queryByText(/email sign-in is temporarily unavailable until captcha is configured/i)).toBeNull();
    expect(await screen.findByRole("button", { name: /^login$/i })).toBeDisabled();
    expect(client.auth.signInWithOtp).not.toHaveBeenCalled();
  });

  it("loads, updates and signs out of a profile", async () => {
    const session: FakeSession = { user: { id: "user-1", email: "jane@example.com", user_metadata: {} } };
    const { client, upsert } = fakeClient(session, "Jane");
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    const name = await screen.findByLabelText("Display name") as HTMLInputElement;
    await waitFor(() => expect(name.value).toBe("Jane"));
    fireEvent.change(name, { target: { value: "  Jane   Wanjiku " } });
    fireEvent.click(screen.getByRole("button", { name: /save profile/i }));
    await waitFor(() => expect(upsert).toHaveBeenCalledWith({ user_id: "user-1", display_name: "Jane Wanjiku" }, { onConflict: "user_id" }));
    expect(client.auth.updateUser).toHaveBeenCalledWith({ data: { display_name: "Jane Wanjiku" } });
    expect(await screen.findByText("Profile saved.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /sign out/i }));
    await waitFor(() => expect(client.auth.signOut).toHaveBeenCalled());
  });
  it("rejects avatar files larger than 2 MB before upload", async () => {
    const session: FakeSession = { user: { id: "user-avatar", email: "avatar@example.com", user_metadata: {} } };
    const { client } = fakeClient(session, "Avatar User");
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    await screen.findByLabelText("Display name");
    const input = screen.getByLabelText("Choose an avatar") as HTMLInputElement;
    const oversizedFile = new File([new Uint8Array(2 * 1024 * 1024 + 1)], "large-avatar.png", { type: "image/png" });
    fireEvent.change(input, { target: { files: [oversizedFile] } });
    expect(await screen.findByRole("alert")).toHaveTextContent("smaller than 2 MB");
    expect(client.auth.updateUser).not.toHaveBeenCalled();
  });

  it("uses provider metadata when no profile row exists", async () => {
    const session: FakeSession = { user: { id: "user-2", email: "a@b.co", user_metadata: { full_name: "Amina Otieno" } } };
    const { client } = fakeClient(session, null);
    getSupabase.mockReturnValue(client);
    render(<AccountPage />);
    const name = await screen.findByLabelText("Display name") as HTMLInputElement;
    await waitFor(() => expect(name.value).toBe("Amina Otieno"));
  });
});
