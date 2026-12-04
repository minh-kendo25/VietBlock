import React, { useRef, useState } from "react";
import { currency, Icon, Notice } from "./shared";
export interface BookingValues {
  serviceId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
}
export interface BookingFormProps {
  services?: { id: string; name: string; duration: number; price: number }[];
  timeSlots?: string[];
  onSubmit?: (values: BookingValues) => void | Promise<void>;
}
export function BookingForm({
  services = [
    { id: "consult", name: "Tư vấn thiết kế", duration: 30, price: 250000 },
    { id: "review", name: "Review giao diện", duration: 60, price: 450000 },
    { id: "workshop", name: "Buổi hướng dẫn 1:1", duration: 90, price: 650000 },
  ],
  timeSlots = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
  onSubmit,
}: BookingFormProps) {
  const [serviceId, setService] = useState(services[0]?.id ?? "");
  const [selectedTime, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const service = services.find((s) => s.id === serviceId) ?? services[0];
  const time = timeSlots.includes(selectedTime) ? selectedTime : "";
  const today = new Intl.DateTimeFormat("sv-SE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    if (!time || !service) {
      setMessage("Vui lòng chọn dịch vụ và khung giờ.");
      return;
    }
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const date = String(f.get("date"));
    const phone = String(f.get("phone")).trim();
    if (!name || date < today) {
      setMessage("Kiểm tra lại họ tên và ngày hẹn.");
      return;
    }
    if (!/^[0-9]{8,20}$/.test(phone.replaceAll(" ", ""))) {
      setMessage("Vui lòng nhập số điện thoại có ít nhất 8 chữ số.");
      return;
    }
    submitting.current = true;
    setMessage("");
    setBusy(true);
    try {
      await onSubmit?.({
        serviceId: service.id,
        date,
        time,
        name,
        phone,
      });
      setMessage(
        onSubmit
          ? "Đã gửi yêu cầu qua onSubmit."
          : `Đã nhận lịch mẫu ${time}, ngày ${date.split("-").reverse().join("/")}. Chưa giữ chỗ thật.`,
      );
    } catch {
      setMessage("Không gửi được lịch hẹn. Vui lòng thử lại.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="vb-root vb-card vb-booking">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">DÀNH MỘT CHÚT THỜI GIAN CHO BẠN</span>
          <h2>Đặt một lịch hẹn.</h2>
        </div>
        <Icon name="calendar" />
      </div>
      <form className="vb-booking-body" onSubmit={submit}>
        <label className="vb-field">
          Dịch vụ
          <select
            value={service?.id ?? ""}
            disabled={!service}
            onChange={(e) => setService(e.target.value)}
          >
            {!service && <option value="">Chưa có dịch vụ</option>}
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {s.duration} phút
              </option>
            ))}
          </select>
        </label>
        <label className="vb-field">
          Ngày hẹn
          <input
            name="date"
            type="date"
            required
            min={today}
            defaultValue={today}
          />
        </label>
        <fieldset className="vb-time-field">
          <legend>Chọn khung giờ</legend>
          {!timeSlots.length && <p>Chưa có khung giờ khả dụng.</p>}
          <div className="vb-time-slots">
            {timeSlots.map((slot) => (
              <label key={slot} className={time === slot ? "selected" : ""}>
                <input
                  required
                  type="radio"
                  name="slot"
                  value={slot}
                  checked={time === slot}
                  onChange={() => setTime(slot)}
                />
                {slot}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="vb-form-grid">
          <label className="vb-field">
            Họ và tên
            <input
              name="name"
              required
              autoComplete="name"
              placeholder="Tên của bạn"
              maxLength={80}
            />
          </label>
          <label className="vb-field">
            Số điện thoại
            <input
              name="phone"
              required
              type="tel"
              pattern="[0-9 ]{8,20}"
              autoComplete="tel"
              placeholder="0900 000 000"
            />
          </label>
        </div>
        <div className="vb-booking-summary">
          <span>{service?.duration ?? 0} phút tư vấn</span>
          <strong>{currency(service?.price ?? 0)}</strong>
        </div>
        <button
          className="vb-button vb-primary vb-wide"
          disabled={busy || !service || !timeSlots.length}
        >
          {busy ? "Đang gửi…" : "Gửi yêu cầu đặt lịch"}
        </button>
        <p className="vb-fine-print">
          Khung giờ mô phỏng. Backend của bạn cần kiểm tra chỗ trống và xác nhận
          lịch.
        </p>
        {message && <Notice>{message}</Notice>}
      </form>
    </section>
  );
}
