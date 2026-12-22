import React from "react";

const icons = ["✦", "☁", "◆", "✦", "☁", "◆"];
function shuffle() {
  const cards = icons.slice();
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
export function LabTriNhoMemory({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en";
  const [deck, deal] = React.useState(icons);
  const [open, show] = React.useState<number[]>([]);
  const [found, match] = React.useState<number[]>([]);
  const [tries, count] = React.useState(0);
  const complete = found.length === deck.length;
  const first = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (open.length !== 2) return;
    const id = setTimeout(() => show([]), 930);
    return () => clearTimeout(id);
  }, [open]);
  function pick(index: number) {
    if (open.length === 2 || open.includes(index) || found.includes(index))
      return;
    if (!open.length) {
      show([index]);
      return;
    }
    count((n) => n + 1);
    if (deck[open[0]] === deck[index]) {
      match([...found, open[0], index]);
      show([]);
    } else show([...open, index]);
  }
  return (
    <section
      className="vb-root vb-lab-tri-nho-memory vb-instrument"
      data-kind="memory"
      data-face="0"
    >
      <small>{en ? "Memory" : "Lật thẻ"} / 01</small>
      <h3>
        {complete
          ? en
            ? "All pairs found!"
            : "Đủ ba cặp rồi!"
          : en
            ? "Find the pairs"
            : "Tìm cặp giống nhau"}
      </h3>
      <div className="vb-pattern">
        {deck.map((icon, i) => {
          const paired = found.includes(i);
          const face = paired || open.includes(i);
          return (
            <button
              type="button"
              key={i}
              ref={i === 0 ? first : undefined}
              onClick={() => pick(i)}
              data-card={paired ? "found" : face ? "open" : "back"}
              aria-disabled={face || open.length === 2}
              aria-label={
                (en ? "Card " : "Thẻ ") +
                (i + 1) +
                (face ? " " + icon : "") +
                (paired ? (en ? " matched" : " đã ghép") : "")
              }
            >
              {face ? icon : "?"}
            </button>
          );
        })}
      </div>
      <span role="status">
        {found.length / 2}/3 {en ? "pairs" : "cặp"} · {tries}{" "}
        {en ? "attempts" : "lần thử"}
      </span>
      <button
        type="button"
        onClick={() => {
          deal(shuffle());
          match([]);
          show([]);
          count(0);
          first.current?.focus();
        }}
      >
        ↺ {en ? "Shuffle & play" : "Trộn và chơi lại"}
      </button>
    </section>
  );
}
