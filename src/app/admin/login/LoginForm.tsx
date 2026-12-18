"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff, LogIn, LoaderCircle } from "lucide-react";
import { loginAction } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <form action={action} className="mt-8 space-y-5">
      <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} required autoComplete="current-password" className="input pr-12" />
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink" aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}</button>
        </div>
      </div>
      {state?.error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{state.error}</p>}
      <button disabled={pending} className="btn-primary w-full py-3.5">{pending ? <LoaderCircle className="size-4 animate-spin" /> : <LogIn className="size-4" />}Sign in</button>
    </form>
  );
}
