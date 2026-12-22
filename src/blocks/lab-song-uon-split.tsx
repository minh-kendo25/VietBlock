import React from "react";
export function LabSongUonSplit({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Basin" : "Lưu vực";
  const [list, setList] = React.useState<number[]>([24, 45, 31]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Upper" : "Thượng",
    en ? "Mid" : "Trung",
    en ? "Lower" : "Hạ",
  ];

  return (
    <section
      className="vb-root vb-lab-song-uon-split vb-instrument"
      data-kind="split"
      data-face="5"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "River" : "Sông Uốn"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-plan">
        {list.map((v, i) => (
          <i key={i} style={{ flex: v, opacity: 1 - i * 0.32 }} />
        ))}
      </div>
      <div>
        {labels.map((s, i) => (
          <label key={s}>
            {s}
            <input
              aria-label={s}
              type="range"
              min="0"
              max="100"
              value={list[i]}
              onChange={(e) => edit(i, e.currentTarget.valueAsNumber)}
            />
            <b>{list[i]}</b>
          </label>
        ))}
      </div>
      <output>
        {list.reduce((sum, v) => sum + v, 0) + (en ? " units" : " đơn vị")}
      </output>
    </section>
  );
}
