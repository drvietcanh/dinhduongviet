export interface DiseaseIndexEntry {
  slug: string;
  title: string;
  specialty: string;
  hubSlug?: string;
  foundationSlugs: string[];
  menuSlugs: string[];
  faqAnchor?: string;
  toolLinks: Array<{ href: string; label: string }>;
}

export const diseaseIndex: DiseaseIndexEntry[] = [
  {
    "slug": "tieu-duong",
    "title": "Đái tháo đường • Tiền đái tháo đường",
    "specialty": "noi-tiet",
    "hubSlug": "tieu-duong",
    "foundationSlugs": [
      "dai-thao-duong",
      "tien-dai-thao-duong",
      "tien-dai-thao-duong-di-lam-ban-ron",
      "khang-insulin-resistance",
      "com-trang-tieu-duong",
      "sai-lam-tieu-duong-bo-com",
      "bun-pho-mi-duong-huyet",
      "canh-bao-hieu-lam-com-tieu-duong",
      "di-cho-tieu-duong"
    ],
    "menuSlugs": [
      "thuc-don-tieu-duong",
      "thuc-don-tieu-duong-ban-ron",
      "thuc-don-tieu-duong-binh-dan",
      "thuc-don-tieu-duong-nguoi-gia"
    ],
    "faqAnchor": "tieu-duong",
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-gl-bua-an?tab=carb",
        "label": "Tính carb & GL"
      },
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      }
    ]
  },
  {
    "slug": "gout",
    "title": "Gout • Acid uric cao",
    "specialty": "noi-tiet",
    "hubSlug": "gout-axit-uric",
    "foundationSlugs": [
      "gout",
      "dinh-duong-benh-gout-axit-uric",
      "tang-acid-uric",
      "tang-acid-uric-chua-gout",
      "sai-lam-gout-chi-do-thit",
      "canh-bao-hieu-lam-gout-dam"
    ],
    "menuSlugs": [
      "thuc-don-gout",
      "thuc-don-gout-ban-ron",
      "thuc-don-gout-binh-dan",
      "thuc-don-gout-nguoi-gia"
    ],
    "faqAnchor": "gout",
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-gl-bua-an?tab=carb",
        "label": "Tính carb & GL"
      },
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      }
    ]
  },
  {
    "slug": "beo-phi",
    "title": "Béo phì và hội chứng chuyển hóa",
    "specialty": "noi-tiet",
    "hubSlug": "beo-phi-chuyen-hoa",
    "foundationSlugs": [
      "beo-phi",
      "hoi-chung-chuyen-hoa",
      "beo-phi-tre-em-hoc-duong",
      "giam-can-khoa-hoc",
      "hieu-dung-ve-calo",
      "sai-lam-giam-can",
      "canh-bao-hieu-lam-giam-can-nhanh"
    ],
    "menuSlugs": [
      "thuc-don-giam-can-kieu-viet"
    ],
    "faqAnchor": "beo-phi",
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-gl-bua-an?tab=carb",
        "label": "Tính carb & GL"
      },
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      }
    ]
  },
  {
    "slug": "tuyen-giap",
    "title": "Tuyến giáp • PCOS",
    "specialty": "noi-tiet",
    "foundationSlugs": [
      "dinh-duong-basedow-cuong-giap",
      "dinh-duong-suy-giap",
      "suy-giap-hypothyroidism",
      "cuong-giap-basedow",
      "buong-trung-da-nang-pcos",
      "dinh-duong-pcos-buong-trung-da-nang"
    ],
    "menuSlugs": [],
    "faqAnchor": "tuyen-giap",
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-gl-bua-an?tab=carb",
        "label": "Tính carb & GL"
      },
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      }
    ]
  },
  {
    "slug": "thuong-than-can-giap",
    "title": "Tuyến thượng thận • Cận giáp",
    "specialty": "noi-tiet",
    "foundationSlugs": [
      "benh-addison-suy-thuong-than",
      "suy-thuong-than-adrenal-fatigue",
      "cuong-can-giap"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-gl-bua-an?tab=carb",
        "label": "Tính carb & GL"
      },
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      }
    ]
  },
  {
    "slug": "huyet-ap",
    "title": "Tăng huyết áp",
    "specialty": "tim-mach",
    "hubSlug": "cao-huyet-ap",
    "foundationSlugs": [
      "tang-huyet-ap",
      "tang-huyet-ap-natri-an-trong-mon-viet",
      "cao-huyet-ap-dash-diet",
      "che-do-dash-tang-huyet-ap",
      "sai-lam-an-nhat",
      "canh-bao-hieu-lam-an-nhat-muoi",
      "giam-muoi-mon-ngon",
      "muoi-duong-trong-thuc-pham",
      "phu-chan-giam-muoi"
    ],
    "menuSlugs": [
      "thuc-don-tang-huyet-ap",
      "thuc-don-huyet-ap-ban-ron",
      "thuc-don-huyet-ap-binh-dan",
      "thuc-don-huyet-ap-nguoi-gia"
    ],
    "faqAnchor": "huyet-ap",
    "toolLinks": [
      {
        "href": "/cong-cu/nuoc-muoi-mon-an",
        "label": "Ước tính muối"
      },
      {
        "href": "/cong-cu/theo-doi-suc-khoe",
        "label": "Theo dõi sức khỏe"
      }
    ]
  },
  {
    "slug": "mo-mau-suy-tim",
    "title": "Mỡ máu • Tim mạch • Suy tim",
    "specialty": "tim-mach",
    "hubSlug": "mo-mau-tim-mach",
    "foundationSlugs": [
      "roi-loan-mo-mau",
      "xo-vua-dong-mach-vanh",
      "benh-tim-mach",
      "dinh-duong-suy-tim",
      "suy-tim-can-nang-muoi-dich",
      "dinh-duong-sau-nhau-mau-co-tim",
      "che-do-trung-hai-viem-khop-tim-mach",
      "thuc-don-mo-mau"
    ],
    "menuSlugs": [],
    "faqAnchor": "tim-mach",
    "toolLinks": [
      {
        "href": "/cong-cu/nuoc-muoi-mon-an",
        "label": "Ước tính muối"
      },
      {
        "href": "/cong-cu/theo-doi-suc-khoe",
        "label": "Theo dõi sức khỏe"
      }
    ]
  },
  {
    "slug": "gan",
    "title": "Gan nhiễm mỡ • Men gan • Xơ gan",
    "specialty": "tieu-hoa",
    "hubSlug": "gan-nhiem-mo",
    "foundationSlugs": [
      "gan-nhiem-mo",
      "gan-nhiem-mo-giam-can-vong-eo",
      "gan-nhiem-mo-an-ngoai-di-lam",
      "gan-nhiem-mo-nafld-fructose",
      "masld-mash-gan-nhiem-mo-chuyen-hoa",
      "men-gan-cao",
      "viem-gan-b-man-tinh",
      "gan-do-ruou-an-uong",
      "dinh-duong-viem-gan",
      "dinh-duong-xo-gan",
      "xo-gan-co-truong-an-uong",
      "xo-gan-co-truong-muoi-dich-dam",
      "sai-lam-gan-nhiem-mo-an-mo",
      "gan-nhiem-mo-nguoi-gay",
      "canh-bao-hieu-lam-gan-bo-gan"
    ],
    "menuSlugs": [
      "thuc-don-gan-nhiem-mo",
      "thuc-don-gan-nhiem-mo-ban-ron",
      "thuc-don-gan-nhiem-mo-binh-dan",
      "thuc-don-gan-nhiem-mo-nguoi-gia"
    ],
    "faqAnchor": "gan",
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "da-day",
    "title": "Dạ dày • Tá tràng • Trào ngược",
    "specialty": "tieu-hoa",
    "hubSlug": "da-day-trao-nguoc",
    "foundationSlugs": [
      "dau-da-day",
      "dau-da-day-hp-ca-phe-thuoc-giam-dau",
      "dau-da-day-di-lam-dung-thuoc",
      "vi-khuan-hp-da-day",
      "dinh-duong-da-day-trao-nguoc",
      "dinh-duong-benh-da-day-nen-an-gi",
      "trao-nguoc-da-day",
      "trao-nguoc-ban-dem",
      "day-bung-sau-an",
      "o-nong-nong-rat-nguc"
    ],
    "menuSlugs": [
      "thuc-don-da-day",
      "thuc-don-da-day-ban-ron",
      "thuc-don-da-day-binh-dan",
      "thuc-don-da-day-nguoi-gia"
    ],
    "faqAnchor": "da-day",
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "dai-trang",
    "title": "Đại tràng • IBS • Rối loạn đi tiêu",
    "specialty": "tieu-hoa",
    "foundationSlugs": [
      "viem-dai-trang-tieu-hoa",
      "viem-ruot-crohn-uc",
      "dinh-duong-hoi-chung-tieu-hoa-ibs",
      "tao-bon-ibs",
      "ibs-an-ngoai-low-fodmap-kieu-viet",
      "dinh-duong-benh-tri",
      "probiotic-va-duong-ruot",
      "tieu-chay-o-nguoi-lon",
      "tieu-chay-mat-nuoc",
      "tieu-chay-cap-tre-em-bu-nuoc",
      "ngo-doc-thuc-pham-gia-dinh"
    ],
    "menuSlugs": [],
    "faqAnchor": "tieu-hoa",
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "soi-mat",
    "title": "Sỏi mật • Viêm tụy",
    "specialty": "tieu-hoa",
    "foundationSlugs": [
      "dinh-duong-benh-gallbladder-mat",
      "dinh-duong-viem-tuy"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "suy-than",
    "title": "Bệnh thận mạn chưa lọc máu",
    "specialty": "than-tiet-nieu",
    "hubSlug": "benh-than",
    "foundationSlugs": [
      "suy-than",
      "benh-than-do-tang-huyet-ap",
      "benh-than-do-dai-thao-duong",
      "ckd-kali-phot-pho-muoi-thuc-hanh",
      "benh-than-iga-dinh-duong",
      "canh-bao-hieu-lam-suy-than-kieng",
      "phu-chan-giam-muoi"
    ],
    "menuSlugs": [],
    "faqAnchor": "than",
    "toolLinks": [
      {
        "href": "/cong-cu/loc-thuc-pham",
        "label": "Lọc thực phẩm"
      },
      {
        "href": "/cong-cu/doi-don-vi",
        "label": "Đổi đơn vị xét nghiệm"
      }
    ]
  },
  {
    "slug": "chay-than",
    "title": "Chạy thận nhân tạo (Lọc máu)",
    "specialty": "than-tiet-nieu",
    "hubSlug": "benh-than",
    "foundationSlugs": [
      "dinh-duong-chay-than-nhan-tao"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/loc-thuc-pham",
        "label": "Lọc thực phẩm"
      },
      {
        "href": "/cong-cu/doi-don-vi",
        "label": "Đổi đơn vị xét nghiệm"
      }
    ]
  },
  {
    "slug": "nhiem-trung-tiet-nieu",
    "title": "Nhiễm trùng tiết niệu (UTI) • Viêm bàng quang",
    "specialty": "than-tiet-nieu",
    "foundationSlugs": [
      "nhiem-trung-tiet-nieu-uti"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/loc-thuc-pham",
        "label": "Lọc thực phẩm"
      },
      {
        "href": "/cong-cu/doi-don-vi",
        "label": "Đổi đơn vị xét nghiệm"
      }
    ]
  },
  {
    "slug": "soi-than",
    "title": "Sỏi thận • Sỏi tiết niệu",
    "specialty": "than-tiet-nieu",
    "hubSlug": "benh-than",
    "foundationSlugs": [
      "soi-than-dinh-duong",
      "nuoc-ham-xuong-canxi"
    ],
    "menuSlugs": [],
    "faqAnchor": "soi-than",
    "toolLinks": [
      {
        "href": "/cong-cu/loc-thuc-pham",
        "label": "Lọc thực phẩm"
      },
      {
        "href": "/cong-cu/doi-don-vi",
        "label": "Đổi đơn vị xét nghiệm"
      }
    ]
  },
  {
    "slug": "loang-xuong",
    "title": "Loãng xương • Thiếu vitamin D",
    "specialty": "co-xuong-khop",
    "foundationSlugs": [
      "loang-xuong",
      "thieu-vitamin-d",
      "canxi-xuong-chac-khoe",
      "sai-lam-loang-xuong-chi-canxi"
    ],
    "menuSlugs": [],
    "faqAnchor": "xuong-khop",
    "toolLinks": [
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      },
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      }
    ]
  },
  {
    "slug": "viem-khop",
    "title": "Viêm khớp • Đau thần kinh tọa",
    "specialty": "co-xuong-khop",
    "foundationSlugs": [
      "viem-khop-dang-thap",
      "dinh-duong-viem-khop",
      "dinh-duong-benh-than-kinh-toa",
      "che-do-trung-hai-viem-khop-tim-mach"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      },
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      }
    ]
  },
  {
    "slug": "thieu-mau",
    "title": "Thiếu máu • Thiếu sắt, B12, folate",
    "specialty": "huyet-hoc",
    "foundationSlugs": [
      "thieu-mau",
      "dinh-duong-thieu-vitamin-b12",
      "sai-lam-thieu-mau-uong-sat",
      "dinh-duong-thieu-ke-kem"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      }
    ]
  },
  {
    "slug": "lupus",
    "title": "Lupus ban đỏ & Bệnh tự miễn",
    "specialty": "huyet-hoc",
    "foundationSlugs": [
      "lupus-ban-do-he-thong"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      }
    ]
  },
  {
    "slug": "hemophilia",
    "title": "Rối loạn đông máu • Hemophilia • Viêm mạch",
    "specialty": "huyet-hoc",
    "foundationSlugs": [
      "roi-loan-dong-mau",
      "dinh-duong-thuoc-chong-dong-mau-warfarin",
      "dinh-duong-benh-thien-sach-hemophilia",
      "viem-mach-dinh-duong"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      }
    ]
  },
  {
    "slug": "dot-quy",
    "title": "Đột quỵ • Tai biến mạch máu não",
    "specialty": "than-kinh",
    "foundationSlugs": [
      "dot-quy-dinh-duong"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      },
      {
        "href": "/cong-cu/theo-doi-suc-khoe",
        "label": "Theo dõi sức khỏe"
      }
    ]
  },
  {
    "slug": "sa-sut-tri-tue",
    "title": "Alzheimer • Parkinson",
    "specialty": "than-kinh",
    "foundationSlugs": [
      "dinh-duong-alzheimer-sa-sut-tri-tue",
      "dinh-duong-parkinson"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      },
      {
        "href": "/cong-cu/theo-doi-suc-khoe",
        "label": "Theo dõi sức khỏe"
      }
    ]
  },
  {
    "slug": "tam-ly",
    "title": "Trầm cảm • Lo âu",
    "specialty": "than-kinh",
    "foundationSlugs": [
      "tram-cam-lo-au-truc-ruot-nao",
      "dinh-duong-tram-cam"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      },
      {
        "href": "/cong-cu/theo-doi-suc-khoe",
        "label": "Theo dõi sức khỏe"
      }
    ]
  },
  {
    "slug": "giac-ngu",
    "title": "Mất ngủ • Thức khuya",
    "specialty": "than-kinh",
    "foundationSlugs": [
      "thuc-pham-giac-ngu",
      "dinh-duong-thuc-khuya"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      },
      {
        "href": "/cong-cu/theo-doi-suc-khoe",
        "label": "Theo dõi sức khỏe"
      }
    ]
  },
  {
    "slug": "copd",
    "title": "Bệnh phổi tắc nghẽn (COPD)",
    "specialty": "ho-hap",
    "hubSlug": "ho-hap-man",
    "foundationSlugs": [
      "dinh-duong-benh-copd"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      },
      {
        "href": "/cong-cu/nuoc-uong",
        "label": "Nhu cầu nước"
      }
    ]
  },
  {
    "slug": "hen-suyen",
    "title": "Hen suyễn • Viêm phế quản mạn",
    "specialty": "ho-hap",
    "hubSlug": "ho-hap-man",
    "foundationSlugs": [
      "dinh-duong-hen-suyen",
      "hen-suyen-beo-phi-giam-can",
      "viem-phe-quan-man-tinh"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      },
      {
        "href": "/cong-cu/nuoc-uong",
        "label": "Nhu cầu nước"
      }
    ]
  },
  {
    "slug": "viem-xoang",
    "title": "Viêm xoang • Viêm mũi dị ứng",
    "specialty": "ho-hap",
    "foundationSlugs": [
      "dinh-duong-viem-mui-di-ung",
      "dinh-duong-viem-xoang",
      "viem-hong-amidan-tai-phat",
      "viem-mui-di-ung-va-viem-xoang-khac-nhau",
      "viem-mui-xoang-dot-bung-phat-an-uong",
      "viem-xoang-di-ung-histamine"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      },
      {
        "href": "/cong-cu/nuoc-uong",
        "label": "Nhu cầu nước"
      }
    ]
  },
  {
    "slug": "ngung-tho-ngu",
    "title": "Ngưng thở khi ngủ (Sleep Apnea)",
    "specialty": "ho-hap",
    "foundationSlugs": [
      "ngung-tho-khi-ngu-sleep-apnea"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/muc-tieu-dinh-duong",
        "label": "Mục tiêu dinh dưỡng"
      },
      {
        "href": "/cong-cu/nuoc-uong",
        "label": "Nhu cầu nước"
      }
    ]
  },
  {
    "slug": "vay-nen-eczema",
    "title": "Vảy nến • Eczema • Viêm da",
    "specialty": "da-lieu",
    "foundationSlugs": [
      "dinh-duong-vay-nen-psoriasis",
      "dinh-duong-eczema-viem-da-co-dia",
      "viem-da-co-dia-eczema",
      "eczema-loai-tru-thuc-pham-dung-cach",
      "eczema-nhat-ky-kich-hoat-bung-phat"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      }
    ]
  },
  {
    "slug": "rung-toc",
    "title": "Rụng tóc (Alopecia)",
    "specialty": "da-lieu",
    "foundationSlugs": [
      "dinh-duong-rung-toc-alopecia"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      }
    ]
  },
  {
    "slug": "rosacea",
    "title": "Chứng đỏ mặt (Rosacea)",
    "specialty": "da-lieu",
    "foundationSlugs": [
      "chung-do-mat-rosacea"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      }
    ]
  },
  {
    "slug": "me-day",
    "title": "Mề đay • Xơ cứng bì",
    "specialty": "da-lieu",
    "foundationSlugs": [
      "me-day-man-dinh-duong",
      "dinh-duong-xo-cung-bi"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/bmi#vong-eo",
        "label": "BMI & Vòng eo"
      }
    ]
  },
  {
    "slug": "ung-thu-tong-quat",
    "title": "Ung thư — Dinh dưỡng tổng quát",
    "specialty": "ung-thu",
    "hubSlug": "ung-thu",
    "foundationSlugs": [
      "ung-thu",
      "suy-dinh-duong-nguoi-benh"
    ],
    "menuSlugs": [],
    "faqAnchor": "ung-thu",
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      },
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      }
    ]
  },
  {
    "slug": "ung-thu-vu",
    "title": "Ung thư Vú",
    "specialty": "ung-thu",
    "hubSlug": "ung-thu",
    "foundationSlugs": [
      "ung-thu-vu-va-dau-nanh",
      "dinh-duong-ung-thu-vu"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      },
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      }
    ]
  },
  {
    "slug": "ung-thu-tieu-hoa",
    "title": "Ung thư Đại tràng • Khó nuốt",
    "specialty": "ung-thu",
    "hubSlug": "ung-thu",
    "foundationSlugs": [
      "dinh-duong-ung-thu-dai-trang",
      "dinh-duong-cho-nguoi-kho-nuot"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      },
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      }
    ]
  },
  {
    "slug": "sau-phau-thuat",
    "title": "Hồi phục sau phẫu thuật",
    "specialty": "ngoai-khoa",
    "foundationSlugs": [
      "dinh-duong-phau-thuat",
      "dinh-duong-sau-phau-thuat"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/tinh-nhu-cau-dam",
        "label": "Tính nhu cầu đạm"
      },
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      }
    ]
  },
  {
    "slug": "nguoi-gia",
    "title": "Người cao tuổi • Ăn ít • Mất cơ",
    "specialty": "phu-nu-nhi",
    "hubSlug": "nguoi-cao-tuoi",
    "foundationSlugs": [
      "dinh-duong-nguoi-cao-tuoi",
      "chan-an-nguoi-cao-tuoi",
      "them-dam-nguoi-gia",
      "nguoi-gia-an-it-mat-co-thuc-hanh",
      "tao-bon-nguoi-cao-tuoi",
      "chon-sua-nguoi-gia",
      "suy-dinh-duong-nguoi-benh"
    ],
    "menuSlugs": [
      "thuc-don-tang-dam-nguoi-gay"
    ],
    "faqAnchor": "nguoi-gia",
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "ba-bau",
    "title": "Mang thai & Cho con bú",
    "specialty": "phu-nu-nhi",
    "hubSlug": "mang-thai",
    "foundationSlugs": [
      "phu-nu-mang-thai",
      "tieu-duong-thai-ky-gestational",
      "thieu-mau-thai-ky",
      "tang-huyet-ap-thai-ky-tien-san-giat",
      "sau-sinh-thieu-sua-an-uong"
    ],
    "menuSlugs": [],
    "faqAnchor": "mang-thai",
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "tre-em",
    "title": "Dinh dưỡng trẻ em & thanh thiếu niên",
    "specialty": "phu-nu-nhi",
    "foundationSlugs": [
      "dinh-duong-tre-em",
      "tao-bon-tre-em",
      "sau-rang-men-rang-tre-em",
      "thieu-mau-tuoi-day-thi",
      "tang-chieu-cao-tuoi-day-thi",
      "tre-tu-ky-tang-dong-adhd",
      "dinh-duong-an-dam-blw",
      "dinh-duong-tre-bieng-an-suy-dinh-duong"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  },
  {
    "slug": "ma-kinh",
    "title": "Mãn kinh — Dinh dưỡng phụ nữ trung niên",
    "specialty": "phu-nu-nhi",
    "foundationSlugs": [
      "dinh-duong-ma-kinh",
      "tien-man-kinh-tang-can"
    ],
    "menuSlugs": [],
    "toolLinks": [
      {
        "href": "/cong-cu/danh-gia-bua-an",
        "label": "Đánh giá bữa ăn"
      },
      {
        "href": "/cong-cu/lap-thuc-don-tuan?mode=day",
        "label": "Kế hoạch bữa ăn"
      }
    ]
  }
];
