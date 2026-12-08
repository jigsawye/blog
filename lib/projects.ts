export interface Project {
  name: string;
  url: string;
  /** Your job title on the project. */
  title: string;
  description: string;
  highlights: string[];
}

export const zawa: Project = {
  name: 'Zawa.',
  url: 'https://zawa.tw',
  title: 'Maintainer',
  description: 'A curated consignment store for pre-owned Japanese menswear.',
  highlights: [
    'Run the store end to end: product curation, brand direction and daily operations.',
    'Built the storefront from scratch on Cloudflare Workers with a D1 database: catalog, checkout, customer accounts, consignment and finance records, and a journal.',
    'Keep it reliable with unit tests, integration tests that run in the Workers runtime, and end-to-end tests.',
    'Work with AI agents on inventory and listing.',
  ],
};

const tokocloud: Project = {
  name: 'TokoCloud',
  url: 'https://tokocloud.tw',
  title: 'Fullstack Engineer',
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
};

const bananas: Project = {
  name: 'Bananas Proptech',
  url: 'https://bananas.com.tw',
  title: 'Fullstack Engineer',
  description: 'A rental management platform for landlords and property managers.',
  highlights: [
    'Modernised the backend: moved the API from NestJS to Fastify, the data layer to Drizzle, and request validation to Zod.',
    'Built the rent CRM and the agent CRM on the web, plus a mobile app for agents.',
    'Built the brand websites that operators use to list their properties.',
  ],
};

/** Side projects, in the order the Side Projects page shows them. The text stays in English for both languages. */
export const projects: Project[] = [zawa, tokocloud, bananas];
