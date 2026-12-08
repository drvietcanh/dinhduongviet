import { defineConfig } from "astro/config";
import sitemap from '@astrojs/sitemap';

const canonicalOnlyFoodAliases = new Set([
  '/thuc-pham/cai-bap-do-tuoi-vdd/',
  '/thuc-pham/khoai-lang-nghe-tuoi-vdd/',
  '/thuc-pham/ca-pha/',
  '/thuc-pham/ca-pha-sua-da/',
  '/thuc-pham/tom-sudo/',
  '/thuc-pham/sua-ong-tho/',
  '/thuc-pham/gao-nep/',
  '/thuc-pham/gao-lut-do/',
  '/thuc-pham/gao-lut-den/',
]);

const mergedArticleRedirects = new Set([
  '/kien-thuc-dinh-duong/chon-dau-an-lanh-manh',
  '/kien-thuc-dinh-duong/dau-da-day-nen-an-gi',
  '/kien-thuc-dinh-duong/dinh-duong-benh-phoi-copd',
  '/kien-thuc-dinh-duong/dinh-duong-benh-vay-nen-psoriasis',
  '/kien-thuc-dinh-duong/dinh-duong-lupus-ban-do',
]);

export default defineConfig({
  site: "https://dinh-duong-viet.pages.dev",
  output: "static",
  redirects: {
    '/kien-thuc-dinh-duong/dung-tin-ngay-trai-cay-thay-com': { status: 301, destination: '/dung-tin-ngay/dung-tin-ngay-trai-cay-thay-com' },
    '/kien-thuc-dinh-duong/dung-tin-ngay-nhin-an-giam-can': { status: 301, destination: '/dung-tin-ngay/dung-tin-ngay-nhin-an-giam-can' },
    '/kien-thuc-dinh-duong/dung-tin-ngay-mat-ong-tieu-duong': { status: 301, destination: '/dung-tin-ngay/dung-tin-ngay-mat-ong-tieu-duong' },
    '/kien-thuc-dinh-duong/dung-tin-ngay-gao-lut-tieu-duong': { status: 301, destination: '/dung-tin-ngay/dung-tin-ngay-gao-lut-tieu-duong' },
    '/kien-thuc-dinh-duong/dung-tin-ngay-duong-phen': { status: 301, destination: '/dung-tin-ngay/dung-tin-ngay-duong-phen' },
    '/kien-thuc-dinh-duong/dung-tin-ngay-chanh-giam-mo-mau': { status: 301, destination: '/dung-tin-ngay/dung-tin-ngay-chanh-giam-mo-mau' },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.includes('/kien-thuc-dinh-duong/dung-tin-ngay-')
          && !canonicalOnlyFoodAliases.has(path)
          && !mergedArticleRedirects.has(path.replace(/\/+$/, ''));
      },
    }),
  ],
  vite: {
    build: {
      cssMinify: true
    }
  }
});
