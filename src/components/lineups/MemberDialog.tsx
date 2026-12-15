import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function CommunityDialog({ title, close, children, busy, error }: {
  title: string;
  close: () => void;
  children: ReactNode;
  busy: boolean;
  error: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog className="hero-picker community-dialog" aria-labelledby="community-title" ref={dialog}
      onCancel={e => { e.preventDefault(); if (!busy) close(); }}
      onClick={e => { if (e.target === dialog.current && !busy) close(); }}>
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 id="community-title" className="font-display text-xl font-bold">{title}</h2>
          <button aria-label={t("Close","Đóng")} className="p-2" disabled={busy} onClick={close}><X size={20}/></button>
        </div>
        {children}
        {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      </div>
    </dialog>
  );
}

export default function MemberDialog({ busy, submit, error, close, reason }: {
  busy: boolean;
  submit: (data: Record<string, string>) => void;
  error: string;
  close: () => void;
  reason: string;
}) {
  const { t } = useLanguage();
  const [register, setRegister] = useState(false);
  const [visible, setVisible] = useState(false);
  const title = register ? t("Create account", "Đăng ký") : t("Sign in", "Đăng nhập");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    submit({
      action: register ? "register" : "login",
      login: String(data.get("login")),
      password: String(data.get("password")),
      username: String(data.get("username") ?? ""),
      displayName: String(data.get("displayName") ?? ""),
    });
  }

  return (
    <CommunityDialog title={title} busy={busy} error={error} close={close}>
      {!register && reason && <p className="mt-1 text-sm text-ink-soft">{reason}</p>}
      <form onSubmit={onSubmit}>
        <label>{register ? "Email" : t("Email or username", "Email hoặc tên đăng nhập")}
          <input name="login" type={register ? "email" : "text"} required maxLength={254}
            autoComplete={register ? "email" : "username"} autoCapitalize="none" />
        </label>
        {register && <>
          <label>{t("Username","Tên đăng nhập")}
            <input name="username" required minLength={3} maxLength={24} pattern="[a-zA-Z0-9_]{3,24}"
              autoComplete="username" autoCapitalize="none" aria-describedby="username-format"/>
            <small id="username-format">{t("3–24 letters (a–z), digits or underscores.", "3–24 ký tự gồm chữ không dấu, số hoặc dấu gạch dưới.")}</small>
          </label>
          <label>{t("Display name", "Tên hiển thị")}
            <input name="displayName" autoComplete="nickname" required minLength={2} maxLength={40}/>
          </label>
        </>}
        <label>{t("Password", "Mật khẩu")}
          <span className="relative">
            <input type={visible ? "text" : "password"} name="password" required minLength={6} maxLength={128}
              autoComplete={register ? "new-password" : "current-password"}
              placeholder={register ? t("At least 6 characters","Tối thiểu 6 ký tự") : undefined}/>
            <button type="button" className="absolute inset-y-0 right-0 px-3" aria-pressed={visible}
              aria-label={t("Show password","Hiện mật khẩu")} onClick={() => setVisible(!visible)}>
              {visible ? <EyeOff size={18}/> : <Eye size={18}/>}
            </button>
          </span>
        </label>
        <button className="formation-action primary" disabled={busy}>{busy ? t("Please wait…","Đang xử lý…") : title}</button>
        <button type="button" className="text-sm text-gold" disabled={busy} onClick={() => setRegister(!register)}>
          {register ? t("Already registered? Sign in","Đã có tài khoản? Đăng nhập") : t("New here? Register","Chưa có tài khoản? Đăng ký")}
        </button>
      </form>
    </CommunityDialog>
  );
}
