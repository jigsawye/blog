import type { Locale } from './i18n';

interface ProjectDetails {
  /** One sentence about the project. */
  description: string;
  highlights: string[];
}

interface Project {
  /** The name, the link and the title stay in English for both languages. */
  name: string;
  url: string;
  /** Your job title on the project. */
  title: string;
  /** The text below the name, in each language. */
  details: Record<Locale, ProjectDetails>;
}

export const zawa: Project = {
  name: 'Zawa.',
  url: 'https://zawa.tw',
  title: 'Maintainer',
  details: {
    en: {
      description: 'A curated consignment store for pre-owned Japanese menswear.',
      highlights: [
        'Run the store end to end: product curation, brand direction and daily operations.',
        'Built the storefront from scratch on Cloudflare Workers with a D1 database: catalog, checkout, customer accounts, consignment and finance records, and a journal.',
        'Keep it reliable with unit tests, integration tests that run in the Workers runtime, and end-to-end tests.',
        'Work with AI agents on inventory and listing.',
      ],
    },
    'zh-TW': {
      description: '精選日本二手男裝的寄售選物店。',
      highlights: [
        '一手包辦整間店：選品、品牌方向和日常營運。',
        '從零打造網站，架在 Cloudflare Workers 和 D1 資料庫上：商品目錄、結帳、會員帳號、寄售與帳務紀錄，以及誌文。',
        '用單元測試、在 Workers 執行環境跑的整合測試和端對端測試維持穩定。',
        '和 AI agent 一起處理庫存與上架。',
      ],
    },
  },
};

const tokocloud: Project = {
  name: 'TokoCloud',
  url: 'https://tokocloud.tw',
  title: 'Fullstack Engineer',
  details: {
    en: {
      description:
        'An operating system for travel agencies in Taiwan: a multi-tenant SaaS ERP that covers orders, payments, tour operations and accounting.',
      highlights: [
        'Built it to replace a legacy e-commerce platform and hand-kept spreadsheets with one system: public tour and lodging listings, member sign-in, booking, checkout and consent forms.',
        'Built the back office for the whole trip lifecycle: orders, travellers, payments, payment-request approvals, departure prep, guide rosters, lodging inventory and equipment.',
        'Designed the money layer: a vendor-neutral core with adapters for four Taiwanese payment gateways, covering checkout, payment queries and refunds, plus internal and external ledgers, settlement and accounting.',
        'Made it multi-tenant from the start: tenant-scoped data access, dynamic role-based permissions, and append-only audit and consent records.',
        'Made every back-office action available three ways from one core: the admin UI, a CLI command and a versioned API endpoint, with the same permissions and audit trail, so both people and AI agents can operate it.',
        'Built a custom tenant storefront on Cloudflare Workers that reads only the public storefront API and holds no database credentials.',
        'Set up the infrastructure: staging and production on Google Cloud with Terraform, plus the product site, developer docs and UI wireframes on Cloudflare Pages.',
        'Keep the codebase in shape with a layered module architecture, dependency rules enforced by lint, and unit and end-to-end tests.',
      ],
    },
    'zh-TW': {
      description:
        '為台灣旅行社做的營運作業系統：多租戶 SaaS ERP，訂單、金流、出團和帳務一套走完。',
      highlights: [
        '用一套系統取代舊電商平台和人工維護的試算表：公開的行程與住宿頁面、會員登入、報名、結帳和同意書。',
        '做涵蓋整趟行程的後台：訂單、旅客、付款、請款核簽、出團準備、領隊排班、住宿庫存和裝備。',
        '設計金流層：和金流商無關的核心，加上四家台灣金流的串接，涵蓋結帳、付款查詢和退款，以及內外帳、結算和會計。',
        '從一開始就是多租戶：依租戶隔離的資料存取、動態的角色權限，以及只能新增的稽核與同意紀錄。',
        '讓每個後台操作都能用三種方式執行，共用同一套核心：後台介面、CLI 命令、版本化的 API。權限和稽核一致，人和 AI agent 都能操作。',
        '做租戶的客製官網，架在 Cloudflare Workers 上，只讀公開的 storefront API，不持有資料庫憑證。',
        '建置基礎設施：用 Terraform 在 Google Cloud 上建 staging 和正式環境，產品官網、開發者文件和介面藍圖放在 Cloudflare Pages。',
        '用分層的模組架構、lint 強制的相依規則，以及單元和端對端測試，維持程式碼品質。',
      ],
    },
  },
};

const bananas: Project = {
  name: 'Bananas Proptech',
  url: 'https://bananas.com.tw',
  title: 'Fullstack Engineer',
  details: {
    en: {
      description: 'A rental management platform for landlords and property managers.',
      highlights: [
        'Modernised the backend: moved the API from NestJS to Fastify, the data layer to Drizzle, and request validation to Zod.',
        'Built the rent CRM and the agent CRM on the web, plus a mobile app for agents.',
        'Built the brand websites that operators use to list their properties.',
      ],
    },
    'zh-TW': {
      description: '給房東和包租代管業者用的租賃管理平台。',
      highlights: [
        '後端現代化：API 從 NestJS 遷到 Fastify，資料層換成 Drizzle，請求驗證改用 Zod。',
        '做租賃 CRM 和仲介 CRM 的網頁版，以及仲介用的手機 App。',
        '做業者對外招租的品牌網站。',
      ],
    },
  },
};

/** Projects, in the order the Projects page shows them. */
export const projects: Project[] = [zawa, tokocloud, bananas];
