import { diseaseHubs, type DiseaseHubConfig } from "./disease-hubs";
import type { IconName } from "../components/ui/Icon.astro";

export const TOOL_COUNT = 27;

export interface NavLinkItem {
  href: string;
  label: string;
  description?: string;
}

export interface NavSubGroup {
  title: string;
  items: NavLinkItem[];
}

export interface NavSection {
  id: string;
  label: string;
  href?: string;
  layout?: "list" | "mega" | "grouped";
  items?: NavLinkItem[];
  groups?: NavSubGroup[];
  footerLink?: NavLinkItem;
}

export interface FooterColumn {
  id: string;
  title: string;
  items: NavLinkItem[];
}

export interface BottomBarItem {
  id: string;
  label: string;
  icon: IconName;
  href?: string;
  action?: "menu";
}

const hubById = new Map<string, DiseaseHubConfig>(
  diseaseHubs.map((hub) => [hub.id, hub])
);

const DISEASE_CLUSTER_DEFS: { title: string; slugs: string[] }[] = [
  {
    title: "Chuyển hóa",
    slugs: ["tieu-duong", "beo-phi-chuyen-hoa", "gout-axit-uric"],
  },
  {
    title: "Tim–Thận",
    slugs: ["cao-huyet-ap", "mo-mau-tim-mach", "benh-than"],
  },
  {
    title: "Tiêu hóa",
    slugs: ["gan-nhiem-mo", "da-day-trao-nguoc", "xo-gan"],
  },
  {
    title: "Chuyên khoa khác",
    slugs: ["ho-hap-man", "ung-thu"],
  },
  {
    title: "Giai đoạn sống",
    slugs: ["mang-thai", "nguoi-cao-tuoi"],
  },
];

const diseaseClusterGroups: NavSubGroup[] = DISEASE_CLUSTER_DEFS.map((cluster) => ({
  title: cluster.title,
  items: cluster.slugs
    .map((slug) => hubById.get(slug))
    .filter((hub): hub is DiseaseHubConfig => Boolean(hub))
    .map((hub) => ({
      href: `/theo-benh/${hub.id}`,
      label: hub.shortName || hub.name,
    })),
})).filter((group) => group.items.length > 0);

export const NAV_SECTIONS: NavSection[] = [
  {
    id: "tra-cuu",
    label: "Tra cứu",
    layout: "list",
    items: [
      { href: "/thuc-pham", label: "Thực phẩm" },
      { href: "/mon-an", label: "Món ăn" },
      { href: "/cong-cu/so-sanh-thuc-pham", label: "So sánh thực phẩm" },
      { href: "/cong-cu/tra-cuu-thuc-pham-viet", label: "Bảng thành phần thực phẩm Việt" },
      { href: "/cong-cu/loc-thuc-pham", label: "Lọc thực phẩm theo chỉ số" },
    ],
  },
  {
    id: "theo-benh",
    label: "Theo bệnh",
    layout: "mega",
    groups: diseaseClusterGroups,
    footerLink: {
      href: "/theo-benh#tat-ca",
      label: "Tất cả 40 nhóm bệnh →",
    },
  },
  {
    id: "bua-an",
    label: "Bữa ăn & Thực đơn",
    layout: "list",
    items: [
      { href: "/thuc-don", label: "Thực đơn tham khảo" },
      { href: "/cong-cu/lap-thuc-don-tuan", label: "Lập thực đơn tuần" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/dia-an-lanh-manh", label: "Đĩa ăn lành mạnh" },
      { href: "/cong-cu/danh-sach-di-cho", label: "Danh sách đi chợ" },
    ],
  },
  {
    id: "cong-cu",
    label: "Công cụ",
    layout: "grouped",
    groups: [
      {
        title: "Hồ sơ & mục tiêu",
        items: [
          { href: "/cong-cu", label: `Tất cả ${TOOL_COUNT} công cụ` },
          { href: "/cong-cu/bmi", label: "BMI & vòng eo" },
          { href: "/cong-cu/muc-tieu-dinh-duong", label: "Mục tiêu dinh dưỡng" },
          { href: "/cong-cu/tinh-nhu-cau-dam", label: "Nhu cầu đạm" },
          { href: "/cong-cu/tra-cuu-nhu-cau-dinh-duong", label: "Tra nhu cầu dinh dưỡng" },
        ],
      },
      {
        title: "Đường huyết",
        items: [
          { href: "/cong-cu/tinh-gl-bua-an", label: "Tính GL & carb bữa ăn" },
          { href: "/cong-cu/duong-do-uong", label: "Đường đồ uống & đường tự do" },
          { href: "/cong-cu/tinh-chat-xo", label: "Tính chất xơ" },
        ],
      },
      {
        title: "Theo dõi & An toàn",
        items: [
          { href: "/cong-cu/nhat-ky", label: "Nhật ký ăn uống" },
          { href: "/cong-cu/theo-doi-suc-khoe", label: "Theo dõi sức khỏe" },
          { href: "/cong-cu/sang-loc-suy-dinh-duong", label: "Sàng lọc suy dinh dưỡng" },
          { href: "/cong-cu/tuong-tac-thuoc-thuc-pham", label: "Tương tác thuốc – thực phẩm" },
        ],
      },
    ],
  },
  {
    id: "kien-thuc",
    label: "Kiến thức",
    layout: "list",
    items: [
      { href: "/kien-thuc-dinh-duong", label: "Thư viện bài viết" },
      { href: "/dung-tin-ngay", label: "Đừng tin ngay" },
      { href: "/hoi-dap", label: "Hỏi nhanh đáp gọn" },
    ],
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "footer-tra-cuu",
    title: "Tra cứu",
    items: [
      { href: "/thuc-pham", label: "Thực phẩm" },
      { href: "/mon-an", label: "Món ăn" },
      { href: "/thuc-don", label: "Thực đơn tham khảo" },
      { href: "/cong-cu/so-sanh-thuc-pham", label: "So sánh thực phẩm" },
      { href: "/cong-cu/tra-cuu-thuc-pham-viet", label: "Bảng thành phần thực phẩm Việt" },
      { href: "/tim-kiem", label: "Tìm kiếm toàn trang" },
    ],
  },
  {
    id: "footer-theo-benh",
    title: "Theo bệnh",
    items: [
      { href: "/theo-benh", label: "Lối vào theo bệnh" },
      ...diseaseHubs.map((hub) => ({
        href: `/theo-benh/${hub.id}`,
        label: hub.shortName || hub.name,
      })),
      { href: "/theo-benh#tat-ca", label: "Tất cả 40 nhóm bệnh" },
    ],
  },
  {
    id: "footer-cong-cu",
    title: "Công cụ",
    items: [
      { href: "/cong-cu", label: `Tất cả ${TOOL_COUNT} công cụ` },
      { href: "/cong-cu/bmi", label: "Tính BMI & vòng eo" },
      { href: "/cong-cu/muc-tieu-dinh-duong", label: "Mục tiêu dinh dưỡng" },
      { href: "/cong-cu/danh-gia-bua-an", label: "Đánh giá bữa ăn" },
      { href: "/cong-cu/tinh-gl-bua-an", label: "Tính GL & carb bữa ăn" },
      { href: "/cong-cu/lap-thuc-don-tuan", label: "Lập thực đơn tuần" },
      { href: "/cong-cu/nhat-ky", label: "Nhật ký ăn uống" },
    ],
  },
  {
    id: "footer-ve-chung-toi",
    title: "Về chúng tôi",
    items: [
      { href: "/tac-gia", label: "Tác giả" },
      { href: "/phuong-phap", label: "Phương pháp và dữ liệu" },
      { href: "/chinh-sach-bien-tap", label: "Chính sách biên tập" },
      { href: "/du-lieu-cua-toi", label: "Dữ liệu của tôi" },
      { href: "mailto:drvietcanh@gmail.com", label: "Liên hệ" },
    ],
  },
];

export const BOTTOM_BAR: BottomBarItem[] = [
  { id: "bar-tra-cuu", label: "Tra cứu", href: "/thuc-pham", icon: "search" },
  { id: "bar-theo-benh", label: "Theo bệnh", href: "/theo-benh", icon: "heart" },
  { id: "bar-nhat-ky", label: "Nhật ký", href: "/cong-cu/nhat-ky", icon: "journal" },
  { id: "bar-menu", label: "Menu", action: "menu", icon: "menu" },
];

export const BREADCRUMB_LABELS: Record<string, string> = {
  "thuc-pham": "Thực phẩm",
  "mon-an": "Món ăn",
  "kien-thuc-dinh-duong": "Kiến thức dinh dưỡng",
  "dung-tin-ngay": "Đừng tin ngay",
  "thuc-don": "Thực đơn tham khảo",
  "theo-benh": "Theo bệnh",
  "cong-cu": "Công cụ",
  "tac-gia": "Tác giả",
  "tim-kiem": "Tìm kiếm",
  "phuong-phap": "Phương pháp và dữ liệu",
  "chinh-sach-bien-tap": "Chính sách biên tập",
  "hoi-dap": "Hỏi nhanh đáp gọn",
  "du-lieu-cua-toi": "Dữ liệu của tôi",
  "bmi": "BMI & vòng eo",
  "muc-tieu-dinh-duong": "Mục tiêu dinh dưỡng",
  "danh-gia-bua-an": "Đánh giá bữa ăn",
  "tinh-gl-bua-an": "Tính GL & carb bữa ăn",
  "lap-thuc-don-tuan": "Lập thực đơn tuần",
  "nhat-ky": "Nhật ký ăn uống",
  "so-sanh-thuc-pham": "So sánh thực phẩm",
  "loc-thuc-pham": "Lọc thực phẩm",
  "duong-do-uong": "Đường đồ uống & đường tự do",
  "dia-an-lanh-manh": "Đĩa ăn lành mạnh",
  "tuong-tac-thuoc-thuc-pham": "Tương tác thuốc – thực phẩm",
  "tra-cuu-thuc-pham-viet": "Bảng thành phần thực phẩm Việt",
  "theo-doi-suc-khoe": "Theo dõi sức khỏe",
  "sang-loc-suy-dinh-duong": "Sàng lọc suy dinh dưỡng",
  "tra-cuu-nhu-cau-dinh-duong": "Tra cứu nhu cầu dinh dưỡng",
  "tinh-nhu-cau-dam": "Tính nhu cầu đạm",
  "tinh-chat-xo": "Tính chất xơ",
  "nuoc-uong": "Nước uống",
  "doi-don-vi": "Đổi đơn vị",
  "danh-sach-di-cho": "Danh sách đi chợ",
  "nuoc-muoi-mon-an": "Ước tính muối món ăn",
};
