import React, { useId, useRef, useState } from "react";
import { Notice, Icon } from "./shared";
export interface LoginFormProps {
  onLogin?: (values: {
    email: string;
    password: string;
  }) => void | Promise<void>;
}
export function LoginForm({ onLogin }: LoginFormProps) {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const passwordId = useId();
  const submitting = useRef(false);
  return (
    <section className="vb-root vb-card vb-auth vb-login">
      <span className="vb-auth-logo">
        <Icon name="box" size={24} />
      </span>
      <span className="vb-eyebrow">RẤT VUI ĐƯỢC GẶP LẠI BẠN</span>
      <h2>Chào mừng trở lại.</h2>
      <p>Đăng nhập để tiếp tục điều bạn đang làm.</p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (submitting.current) return;
          const f = new FormData(e.currentTarget);
          submitting.current = true;
          setMessage("");
          setBusy(true);
          try {
            await onLogin?.({
              email: String(f.get("email")),
              password: String(f.get("password")),
            });
            setMessage(
              onLogin
                ? "Đã gọi onLogin."
                : "Đây là form minh họa; chưa đăng nhập hoặc lưu mật khẩu.",
            );
          } catch {
            setMessage("Chưa đăng nhập được. Kiểm tra lại thông tin.");
          } finally {
            submitting.current = false;
            setBusy(false);
          }
        }}
      >
        <label className="vb-field">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="username"
            placeholder="ban@email.com"
          />
        </label>
        <div className="vb-field">
          <label htmlFor={passwordId}>Mật khẩu</label>
          <span className="vb-password">
            <input
              id={passwordId}
              name="password"
              type={show ? "text" : "password"}
              required
              minLength={8}
              autoComplete="current-password"
              placeholder="Tối thiểu 8 ký tự"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              aria-controls={passwordId}
            >
              {show ? "Ẩn" : "Hiện"}
            </button>
          </span>
        </div>
        <button className="vb-button vb-primary vb-wide" disabled={busy}>
          {busy ? "Đang xử lý…" : "Đăng nhập"}
        </button>
      </form>
      {message && <Notice>{message}</Notice>}
      <small>Demo giao diện. Hãy dùng thông tin giả để thử.</small>
    </section>
  );
}
