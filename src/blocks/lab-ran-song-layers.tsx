import React from "react";
export function LabRanSongLayers({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Habitat" : "Sinh cảnh";
  const [list, setList] = React.useState<number[]>([16, 32, 54]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Grass" : "Cỏ",
    en ? "Rock" : "Đá",
    en ? "Coral" : "San hô",
  ];

  return (
    <section
      className="vb-root vb-lab-ran-song-layers vb-instrument"
      data-kind="layers"
      data-face="3"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Reef" : "Rạn Sống"} / 01</small>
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
