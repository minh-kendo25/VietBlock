const collection = "Thử nghiệm";

export const experimentBlocks = [
  {
    id: "meme-caption",
    component: "MemeCaption",
    name: "Mèo phán",
    tag: "Mèo 3D · Sửa lời thoại",
    description:
      "Trình biên tập lời thoại trên một tấm meme in lệch màu, với chân dung mèo 3D nguyên bản.",
    props: [
      ["defaultCaption", "string", "Lời thoại ban đầu."],
      [
        "onCaptionChange",
        "(caption) => void",
        "Nhận lời thoại mỗi khi người dùng sửa hoặc chọn mẫu.",
      ],
    ],
    pair: ["brutal", "lime", "soft", "rose"],
  },
  {
    id: "isometric-desk",
    component: "IsometricDesk",
    name: "Phòng isometric",
    tag: "Không gian 3D · Đổi ánh sáng",
    description:
      "Một góc làm việc dựng theo phối cảnh isometric bằng CSS 3D. Chuyển giữa ba chế độ ánh sáng.",
    props: [["onSelect", "(mode) => void", "Nhận chế độ ánh sáng được chọn."]],
    pair: ["midnight", "violet", "glass", "cyan"],
  },
  {
    id: "vinyl-deck",
    component: "VinylDeck",
    name: "Đài đĩa than",
    tag: "Đĩa xoay · Chọn bản thu",
    description:
      "Máy đĩa than 2.5D với vân rãnh, cần kim và tem đĩa đổi màu theo bản thu được chọn.",
    props: [["onSelect", "(title) => void", "Nhận tên bản thu được chọn."]],
    pair: ["editorial", "amber", "midnight", "rose"],
  },
  {
    id: "prism-pass",
    component: "PrismPass",
    name: "Vé hologram",
    tag: "Giấy ánh kim · Lật hai mặt",
    description:
      "Vé sự kiện ánh kim với hai mặt. Lật để xem địa điểm, cổng vào và ghế.",
    props: [["eventName", "string", "Tên sự kiện in ở mặt trước."]],
    pair: ["glass", "indigo", "midnight", "violet"],
  },
  {
    id: "terrain-postcards",
    component: "TerrainPostcards",
    name: "Bưu thiếp địa hình",
    tag: "Giấy cắt lớp · Đổi điểm đến",
    description:
      "Bộ bưu thiếp xếp lớp minh họa Đà Lạt, Ninh Bình và Quy Nhơn bằng đường nét và bóng giấy.",
    props: [
      ["onSelect", "(destination) => void", "Nhận tên điểm đến đang hiển thị."],
    ],
    pair: ["editorial", "emerald", "soft", "amber"],
  },
  {
    id: "material-lab",
    component: "MaterialLab",
    name: "Xưởng vật liệu",
    tag: "Ánh phản chiếu · Mã màu",
    description:
      "Một vật thể nổi đổi hình và bề mặt giữa thạch mơ, chrome tím và men ngọc. Hiển thị mã màu tương ứng.",
    props: [
      ["onSelect", "(hex) => void", "Nhận mã HEX của vật liệu được chọn."],
    ],
    pair: ["midnight", "rose", "glass", "violet"],
  },
].map((block) => ({
  ...block,
  category: collection,
  size: "wide",
  props: [["locale", '"vi" | "en"', "Ngôn ngữ của demo."], ...block.props],
}));
