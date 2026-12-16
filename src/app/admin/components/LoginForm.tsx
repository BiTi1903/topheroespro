// app/admin/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { auth } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const [shown, reveal] = useState(false);
  const [busy, setBusy] = useState(false);
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setError("");
    } catch {
      setError("Email hoặc mật khẩu không đúng!");
    } finally { setBusy(false); }
  };

  return (
    <div className="studio-login">
      <div>
        <div className="login-land" aria-hidden />
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <div className="studio-label"><ShieldCheck size={18}/> Khu vực quản trị</div>
            <h1 className="mt-4 text-4xl text-amber-100">Đăng nhập</h1>
            <p className="mt-3 text-sm leading-6 text-ink-soft">Quản lý trang chủ, bài viết, thuật ngữ và điểm đội hình.</p>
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
              type={shown?"text":"password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-gold-bright focus:ring-2 focus:ring-gold-bright/25"
            />
          </label>
          <button type="button" className="flex items-center gap-2 text-sm text-ink-soft" onClick={()=>reveal(!shown)}>
            {shown?<EyeOff size={16}/>:<Eye size={16}/>} {shown?"Ẩn":"Hiện"} mật khẩu
          </button>
          {error && (
            <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error} Kiểm tra lại rồi thử lần nữa.
            </p>
          )}
          <button disabled={busy} type="submit" className="btn-fantasy-gold w-full !py-3 text-sm uppercase tracking-wider">
            {busy?"Đang đăng nhập…":"Đăng nhập"}
          </button>
        </form>
      </div>
    </div>
  );
}
