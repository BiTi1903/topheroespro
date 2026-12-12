// app/admin/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { auth } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Lock } from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setError("");
    } catch (err) {
      setError("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center bg-night px-4 py-16">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleLogin}
          className="frame-run fr-s5 relative space-y-5 rounded-2xl border border-white/10 bg-night-2 p-8 text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
        >
          <div className="mb-2 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl bg-gold-bright/15 text-gold-bright ring-1 ring-gold-bright/40">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-display text-3xl font-bold text-[#f7efdc]">Quản trị</h1>
            <p className="mt-1.5 text-sm text-white/60">Đăng nhập để quản lý cẩm nang</p>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-white/55">Email</span>
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-gold-bright focus:ring-2 focus:ring-gold-bright/25"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-white/55">Mật khẩu</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-gold-bright focus:ring-2 focus:ring-gold-bright/25"
            />
          </label>
          {error && (
            <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error} Kiểm tra lại rồi thử lần nữa.
            </p>
          )}
          <button type="submit" className="btn-fantasy-gold w-full !py-3 text-sm uppercase tracking-wider">
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}
