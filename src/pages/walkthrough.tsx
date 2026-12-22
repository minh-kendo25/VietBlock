import React, { useLayoutEffect, useRef } from "react";
import { t } from "./preferences";
import { Glyph } from "./navigation";

export function Walkthrough({
  step,
  close,
}: {
  step: number;
  close: () => void;
}) {
  const guide = useRef<HTMLDivElement>(null);
  const stops = [
    [
      ".tray-plus",
      t("Thêm block đầu tiên", "Add a block"),
      t(
        "Nhấn Thêm block để mở kho. Số trên mỗi block cho biết thứ tự của nó trên trang.",
        "Press Add block to open the library. Each number shows the position of a block on the page.",
      ),
    ],
    [
      ".tray-grid",
      t("Chọn một block", "Choose a block"),
      t(
        "Chạm vào một mẫu trong kho. Mẫu sẽ được đặt vào chỗ trống trên trang.",
        "Pick a block from the library. It goes straight into an empty slot.",
      ),
    ],
    [
      ".wb-write",
      t("Viết nội dung của bạn", "Make it yours"),
      t(
        "Nhấn Sửa chữ để viết trực tiếp trên toàn trang. Mình sẽ đưa bạn đến block vừa thêm.",
        "Select Edit text to type anywhere on the page, starting with your new block.",
      ),
    ],
    ["", "", ""],
    [
      ".wb-preview",
      t("Kiểm tra trang", "Review the page"),
      t(
        "Nhấn Xem thử để đọc từ bìa đến cuối trang và thử các nút vừa chỉnh.",
        "Press Preview to read the page and try the controls.",
      ),
    ],
    [
      ".wb-export",
      t("Mang trang về máy", "Take the page with you"),
      t(
        "Nhấn Xuất. Chọn HTML để mở ngay hoặc Mã nguồn để tiếp tục với React. Quay về Bàn ghép nếu muốn chỉnh tiếp.",
        "Open Export. Choose HTML for a standalone file or Source code for React. Return to Builder for more edits.",
      ),
    ],
  ];
  const [selector, title, body] = stops[step - 1];
  useLayoutEffect(() => {
    const card = guide.current!;
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) {
      close();
      return;
    }
    el.setAttribute("data-guided", "");
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
    function fit() {
      const box = el!.getBoundingClientRect();
      if (step === 2 && box.right + card.offsetWidth + 26 < innerWidth) {
        card.style.left = box.right + 18 + "px";
        card.style.top = box.top + "px";
        return;
      }
      const x = Math.max(
        10,
        Math.min(
          innerWidth - card.offsetWidth - 10,
          box.left + box.width / 2 - card.offsetWidth / 2,
        ),
      );
      const y =
        box.bottom + 14 + card.offsetHeight < innerHeight
          ? box.bottom + 14
          : box.top - 14 - card.offsetHeight;
      card.style.left = x + "px";
      card.style.top =
        Math.max(10, Math.min(y, innerHeight - card.offsetHeight - 10)) + "px";
    }
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    watch.observe(card);
    window.addEventListener("scroll", fit, true);
    window.addEventListener("resize", fit);
    return () => {
      el.removeAttribute("data-guided");
      watch.disconnect();
      window.removeEventListener("scroll", fit, true);
      window.removeEventListener("resize", fit);
    };
  }, [selector]);
  return (
    <div ref={guide} className="walking" role="status">
      <div>
        <b>{step}/6</b>
        <strong>{title}</strong>
        <button aria-label={t("Đóng hướng dẫn", "Close guide")} onClick={close}>
          <Glyph name="close" />
        </button>
      </div>
      <p>{body}</p>
    </div>
  );
}
