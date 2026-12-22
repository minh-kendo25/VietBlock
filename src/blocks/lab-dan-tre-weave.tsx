import React from "react";
export function LabDanTreWeave({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Weave" : "Hoa văn";
  const [list, setList] = React.useState<number[]>([
    0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1,
  ]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));

  return (
    <section
      className="vb-root vb-lab-dan-tre-weave vb-instrument"
      data-kind="weave"
      data-face="1"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Basketry" : "Đan Tre"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-pattern">
        {list.map((n, i) => (
          <button
            key={i}
            type="button"
            aria-label={heading + " " + (i + 1)}
            aria-pressed={!!n}
            onClick={() => edit(i, +!n)}
          />
        ))}
      </div>
    </section>
  );
}
