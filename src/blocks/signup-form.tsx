import React, { useRef, useState } from "react";
import { Notice, Icon } from "./shared";
export interface SignupFormProps {
  onSignup?: (values: {
    name: string;
    email: string;
    password: string;
  }) => void | Promise<void>;
}
export function SignupForm({ onSignup }: SignupFormProps) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  return (
    <section className="vb-root vb-card vb-auth vb-signup">
      <span className="vb-auth-logo">
        <Icon name="plus" size={24} />
      </span>
      <span className="vb-eyebrow">MỌI ĐIỀU HAY ĐỀU CÓ KHỞI ĐẦU</span>
      <h2>
        Không gian mới.
        <br />Ý tưởng mới.
      </h2>
      <p>Tạo hồ sơ để bắt đầu hành trình của bạn.</p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (submitting.current) return;
          const f = new FormData(e.currentTarget);
          const values = {
            name: String(f.get("name")).trim(),
            email: String(f.get("email")),
            password: String(f.get("password")),
          };
          if (!values.name) {
            setMessage("Vui lòng nhập tên của bạn.");
            return;
          }
          submitting.current = true;
          setMessage("");
          setBusy(true);
          try {
            await onSignup?.(values);
            setMessage(
              onSignup
                ? "Đã gọi onSignup."
                : "Đã thử form thành công. Chưa tạo tài khoản hoặc lưu thông tin.",
            );
          } catch {
            setMessage("Chưa tạo được tài khoản. Vui lòng thử lại.");
          } finally {
            submitting.current = false;
            setBusy(false);
          }
        }}
      >
        <label className="vb-field">
          Tên của bạn
          <input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Nguyễn Minh Anh"
          />
        </label>
        <label className="vb-field">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="ban@email.com"
          />
        </label>
        <label className="vb-field">
          Mật khẩu
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Ít nhất 8 ký tự"
          />
        </label>
        <button className="vb-button vb-primary vb-wide" disabled={busy}>
          {busy ? "Đang xử lý…" : "Tạo tài khoản mẫu"}
        </button>
      </form>
      {message && <Notice>{message}</Notice>}
      <small>Không lưu mật khẩu trong demo. Dùng thông tin giả để thử.</small>
    </section>
  );
}
