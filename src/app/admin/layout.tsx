"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { onIdTokenChanged } from "firebase/auth";
import { PanelsTopLeft, Film, Newspaper, Megaphone, BookOpen, Trophy, LogOut } from "lucide-react";
import { auth } from "@/firebase";
import Brand from "@/components/Brand";
import LoginForm from "./components/LoginForm";
import "./studio.css";

const links = [
  { href: "/admin/home", icon: PanelsTopLeft, title: "Trang chủ" },
  { href: "/admin/videos", icon: Film, title: "Video" },
  { href: "/admin", icon: Newspaper, title: "Bài viết" },
  { href: "/admin/update", icon: Megaphone, title: "Cập nhật" },
  { href: "/admin/thuat-ngu", icon: BookOpen, title: "Thuật ngữ" },
  { href: "/admin/doi-hinh", icon: Trophy, title: "Điểm đội" },
];

export default function AdminLayout({children}: {children: ReactNode}) {
  const path = usePathname();
  const [session, setSession] = useState<"login" | "loading" | "denied" | {uid:string}>("loading");
  useEffect(() => onIdTokenChanged(auth, async user => {
    if (!user || user.isAnonymous) return setSession("login");
    const token = await user.getIdTokenResult().catch(() => null);
    if (auth.currentUser !== user) return;
    // Existing accounts without custom claims rely on Firestore write rules.
    const allowed = token && (token.claims.admin === undefined || token.claims.admin === true);
    setSession(allowed ? {uid:user.uid} : "denied");
  }), []);
  const signedIn = typeof session === "object";
  return <div className="studio">
    <header className="studio-bar"><div>
      <Brand />
      {signedIn && <nav>{links.map(({href,title,icon: Icon}) =>
        <Link key={href} href={href} aria-current={path===href?"page":undefined}><Icon size={17}/>{title}</Link>
      )}</nav>}
      {signedIn ? <button onClick={() => auth.signOut()}><LogOut size={17}/> Đăng xuất</button> : <Link href="/">Về website ↗</Link>}
    </div></header>
    {path==="/admin/logout" ? children : signedIn ? <div key={session.uid}>{children}</div>
      : session==="loading" ? <p className="py-36 text-center" role="status">Đang kiểm tra đăng nhập…</p>
      : session==="login" ? <LoginForm/> : <div className="py-36 text-center"><p>Không xác nhận được quyền quản trị.</p>
        <button className="btn-ghost mt-4" onClick={()=>auth.signOut()}>Đổi tài khoản</button></div>}
  </div>;
}
