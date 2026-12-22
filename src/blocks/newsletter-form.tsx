import React, { useRef, useState } from "react";
import { Notice } from "./shared";
export interface NewsletterFormProps {
  title?: string;
  description?: string;
  onSubscribe?: (email: string) => void | Promise<void>;
}
export function NewsletterForm({
  title = "Một chút cảm hứng, mỗi tuần.",
  description,
  onSubscribe,
}: NewsletterFormProps) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  return (
    <section className="vb-root vb-card vb-newsletter">
      <span className="vb-newsletter-art" aria-hidden="true">
        @
      </span>
      <span className="vb-eyebrow">GÓC THƯ NHỎ</span>
      <h2>{title}</h2>
      <p>
        {description ??
          "Ý tưởng mới, câu chuyện hay và những điều đáng lưu lại. Đến hộp thư của bạn."}
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (submitting.current) return;
          const email = String(new FormData(e.currentTarget).get("email"));
          submitting.current = true;
          setMessage("");
          setBusy(true);
          try {
            await onSubscribe?.(email);
            setMessage(
              onSubscribe
                ? "Đã gửi email qua onSubscribe."
                : "Đã nhận email mẫu. Chưa đăng ký nhận thư thật.",
            );
          } catch {
            setMessage("Chưa gửi được. Vui lòng thử lại.");
          } finally {
            submitting.current = false;
            setBusy(false);
          }
        }}
      >
        <label>
          <span className="vb-sr-only">Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="ban@email.com"
            aria-label="Email nhận bản tin"
          />
        </label>
        <button className="vb-button vb-primary" disabled={busy}>
          {busy ? "Đang gửi…" : "Nhận bản tin"}
        </button>
      </form>
      <small>Dữ liệu minh họa. Chỉ gửi đi khi bạn nối callback.</small>
      {message && <Notice>{message}</Notice>}
    </section>
  );
}
