import React, { useRef, useState } from "react";
import { Notice } from "./shared";
export interface ContactFormProps {
  onSubmit?: (values: {
    name: string;
    email: string;
    message: string;
  }) => void | Promise<void>;
}
export function ContactForm({ onSubmit }: ContactFormProps) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  return (
    <section className="vb-root vb-card vb-contact">
      <div className="vb-contact-intro">
        <span className="vb-eyebrow">BẮT ĐẦU MỘT CUỘC TRÒ CHUYỆN</span>
        <h2>
          Kể mình nghe
          <br />ý tưởng của bạn.
        </h2>
        <p>Một lời chào có thể là khởi đầu của một điều rất hay.</p>
        <span className="vb-contact-art" aria-hidden="true">
          ✳
        </span>
        <small>Biểu mẫu liên hệ minh họa.</small>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (submitting.current) return;
          const f = new FormData(e.currentTarget);
          const values = {
            name: String(f.get("name")).trim(),
            email: String(f.get("email")),
            message: String(f.get("message")).trim(),
          };
          if (!values.name || !values.message) {
            setMessage("Vui lòng điền họ tên và lời nhắn.");
            return;
          }
          submitting.current = true;
          setMessage("");
          setBusy(true);
          try {
            await onSubmit?.(values);
            setMessage(
              onSubmit
                ? "Đã gửi thông tin qua onSubmit."
                : "Đã nhận lời nhắn mẫu. Chưa gửi email thật.",
            );
          } catch {
            setMessage("Gửi chưa thành công. Vui lòng thử lại.");
          } finally {
            submitting.current = false;
            setBusy(false);
          }
        }}
      >
        <label className="vb-field">
          Họ và tên
          <input
            name="name"
            required
            maxLength={80}
            placeholder="Tên của bạn"
          />
        </label>
        <label className="vb-field">
          Email
          <input
            name="email"
            type="email"
            required
            placeholder="ban@email.com"
          />
        </label>
        <label className="vb-field">
          Lời nhắn
          <textarea
            name="message"
            required
            maxLength={1500}
            rows={4}
            placeholder="Bạn đang ấp ủ điều gì?"
          />
        </label>
        <button className="vb-button vb-primary" disabled={busy}>
          {busy ? "Đang gửi…" : "Gửi lời nhắn"}
        </button>
        {message && <Notice>{message}</Notice>}
      </form>
    </section>
  );
}
