import React from "react";
export function LabSuaBienCart({
  locale = "vi",
  time,
}: {
  locale?: "vi" | "en";
  time?: string;
}) {
  const en = locale === "en",
    heading = en ? "Tickets" : "Vé thủy cung";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const [confirmed, confirmVisit] = React.useState(false);
  React.useEffect(() => {
    confirmVisit(false);
  }, [time, list]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Adult" : "Lớn",
    en ? "Child" : "Trẻ",
    en ? "Audio" : "Audio",
  ];
  const values = [190, 95, 30];

  return (
    <section
      className="vb-root vb-lab-sua-bien-cart vb-instrument"
      data-kind="cart"
      data-face="3"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Jellyfish" : "Trôi"} / 02</small>
      <h3>{heading}</h3>
      {time !== undefined && (
        <span role="status">
          {time
            ? (en ? "Visit at " : "Giờ vào cửa · ") + time
            : en
              ? "Pick a visit time"
              : "Chọn giờ vào cửa ở mục Suất tham quan"}
        </span>
      )}
      {labels.map((s, i) => (
        <div key={s} className="vb-choices">
          <span>
            {s} · {values[i]}k
          </span>
          <button
            type="button"
            aria-label={"− " + s}
            disabled={!list[i]}
            onClick={() => edit(i, list[i] - 1)}
          >
            −
          </button>
          {list[i]}
          <button
            type="button"
            aria-label={"+ " + s}
            onClick={() => edit(i, list[i] + 1)}
          >
            ＋
          </button>
        </div>
      ))}
      <output>
        {list.reduce((sum, v, i) => sum + v * values[i], 0) + "k ₫"}
      </output>
      {time !== undefined && (
        <button
          type="button"
          disabled={confirmed || !time || (!list[0] && !list[1])}
          onClick={() => confirmVisit(true)}
        >
          {confirmed
            ? (en ? "Demo pass ready · " : "Đã tạo vé mẫu · ") + time
            : en
              ? "Confirm demo pass"
              : "Xác nhận vé mẫu"}
        </button>
      )}
    </section>
  );
}
