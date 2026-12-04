import React, { useState } from "react";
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
  return (
    <section className="vb-root vb-card vb-auth">
      <span className="vb-auth-logo">
        <Icon name="box" size={24} />
      </span>
      <span className="vb-eyebrow">RẤT VUI ĐƯỢC GẶP LẠI BẠN</span>
      <h2>Chào mừng trở lại.</h2>
      <p>Đăng nhập để tiếp tục điều bạn đang làm.</p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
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
        <label className="vb-field">
          Mật khẩu
          <span className="vb-password">
            <input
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
            >
              {show ? "Ẩn" : "Hiện"}
            </button>
          </span>
        </label>
        <button className="vb-button vb-primary vb-wide" disabled={busy}>
          {busy ? "Đang xử lý…" : "Đăng nhập"}
        </button>
      </form>
      {message && <Notice>{message}</Notice>}
      <small>Demo giao diện. Hãy dùng thông tin giả để thử.</small>
    </section>
  );
}
