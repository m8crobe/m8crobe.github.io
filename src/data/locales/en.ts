import type { PortfolioLocaleData } from '../../i18n/types';

/**
 * English Portfolio Data
 * - Adheres strictly to confidentiality policy (no client names, internal system paths, or unverified metrics).
 * - Retains BOM (Bill of Materials) terminology and accurate scope of responsibilities.
 */
export const enPortfolioData: PortfolioLocaleData = {
  profile: {
    name: 'Narae Jo',
    englishName: '',
    roleTitle: 'Java Backend & Manufacturing IT Developer',
    targetDomains: ['Manufacturing IT', 'Engineering Systems', 'DX · AX', 'Backend Development'],
    headline:
      'A developer who understands both manufacturing shop-floor operations and enterprise business systems, solving practical operational challenges with Java development experience and generative AI workflows.',
    careerHighlights: [
      {
        label: 'Software Development',
        value: 'Sep 2023 – Present',
        detail: 'Java-based Enterprise Business Systems (SI)',
      },
      {
        label: 'Core Domains',
        value: 'BOM · Master Data · Procurement · ERP Integration',
        detail: 'Java business logic, SQL/PL/SQL, HTTPS REST API integration',
      },
      {
        label: 'Prior Shop-Floor Experience',
        value: '~3 Years in Manufacturing',
        detail: 'Camera module/electronics & semiconductor inspection, MES inventory',
      },
      {
        label: 'AI & Automation',
        value: 'Workflow Tooling & Automation',
        detail: 'Handover HTML document builder, automated RSS news pipeline',
      },
    ],
    coreTechStack: [
      'Java',
      'Spring',
      'MyBatis',
      'Oracle / PL/SQL',
      'MS SQL Server',
      'JavaScript',
      'REST API / HTTPS',
      'BOM · ERP Integration',
    ],
    contact: {
      email: 'm8crobe@gmail.com',
      githubUrl: 'https://github.com/m8crobe',
      githubLabel: 'github.com/m8crobe',
      resumePdfUrl: '',
    },
  },
  about: {
    leadParagraph:
      'Since September 2023, I have developed enterprise business systems in Java across manufacturing domains including BOM (Bill of Materials) and master data management, procurement system conversion, and external ERP integration. Prior to software engineering, I worked for approximately three years on manufacturing shop floors. Combining hands-on domain familiarity with practical generative AI and automation experience, I am expanding my expertise toward Manufacturing IT, Engineering systems, DX/AX, and backend development.',
    points: [
      {
        id: 'backend-db-work',
        title: 'Java Business Logic & Database-Driven Systems',
        description:
          'Implemented Java service logic, SQL Mappers, Oracle PL/SQL, and MS SQL Server data queries and processing across product data, master data, and procurement/bidding modules.',
      },
      {
        id: 'interface-reliability',
        title: 'System Transition Support & External ERP Integration',
        description:
          'Built dual-operation features for legacy and revised data structures, unified queries across heterogeneous schemas, HTTPS REST API integrations, and DB commit/rollback transaction handling based on JSON responses.',
      },
      {
        id: 'field-and-system',
        title: 'Distinct Prior Manufacturing Shop-Floor Background',
        description:
          'Separately from software development, worked for about three years in electronics (camera modules) and semiconductor manufacturing handling inspection, rework, and MES-based physical vs. system inventory reconciliation.',
      },
      {
        id: 'ai-and-growth',
        title: 'Generative AI Workflow Improvement & Growth Direction',
        description:
          'Planned and built an HTML handover documentation tool applied in real work, automated overseas news collection and translation delivery, and continue expanding into Manufacturing IT, Engineering, and DX/AX.',
      },
    ],
  },
  career: [
    {
      id: 'automotive-bom-system',
      projectName: 'Product Information & Master Data System Enhancement (Major Domestic Automotive Manufacturer)',
      period: '2024.11 ~ 2026.10',
      domain: 'BOM (Bill of Materials) · Master Data · ERP Integration',
      summary:
        'Enhanced BOM and master data management modules and related systems in response to product and master data structural changes, implementing dual legacy/new data operation and external ERP integration.',
      roleDetails: {
        role: 'Dedicated to Business UI & Related Business Logic Development',
        scopes: [
          'Analyzed legacy source code and assessed change impact',
          'Reviewed implementation approaches from screen specifications and coordinated with PL',
          'Developed business UI screens, Java service logic, and SQL Mappers',
          'Implemented data processing and external ERP system integration',
          'Conducted feature testing, defect analysis, and bug fixes',
          'Incorporated user testing feedback and functional improvements',
        ],
        workflowSteps: [
          'Legacy Analysis',
          'Approach & PL Alignment',
          'Implementation',
          'Testing & Bug Fixes',
          'Feedback Refinement',
        ],
      },
      responsibilities: [
        'Developed BOM (Bill of Materials) and master data management modules and enhanced related systems for structural changes',
        'Built work order creation, inquiry, and status management features and participated in manufacturing business UI development',
        'Implemented dual operation supporting legacy and new data structures and improved screens/workflows to prevent processing errors',
        'Implemented Java service logic and authored SQL Mappers and SQL queries aligned with schema changes',
        'Built UNION ALL-based unified inquiry across datasets with differing column structures and data types',
        'Enhanced common error validation logic using Oracle PL/SQL',
        'Processed business data for HTTPS-based REST API integration with external ERP systems and implemented SSL/TLS certificate handling',
        'Parsed JSON responses and implemented DB transaction commit/rollback according to processing results',
      ],
      techTags: [
        'Java',
        'Spring',
        'Oracle',
        'PL/SQL',
        'SQL Mapper',
        'REST API',
        'HTTPS',
        'SSL/TLS',
        'JSON',
        'BOM',
        'ERP Integration',
      ],
    },
    {
      id: 'nonferrous-procurement-conversion',
      projectName: 'Procurement System Conversion (Domestic Non-Ferrous Metal Smelting Enterprise)',
      period: '2024.04 ~ 2024.09',
      domain: 'Procurement & Supplier Management Conversion',
      summary:
        'Participated in a procurement and supplier management system conversion project, developing screens and data processing logic for approvals, unit-price contracts, supplier bidding, and bid cost management.',
      responsibilities: [
        'Participated in procurement and supplier management system conversion',
        'Developed features for approvals, unit-price contracts, and supplier bidding',
        'Developed bid cost information management features',
        'Implemented data query and processing logic on MS SQL Server',
        'Developed business UI screens and linked data processing logic',
      ],
      techTags: ['Java', 'JavaScript', 'MS SQL Server', 'SQL', 'Procurement'],
    },
    {
      id: 'shipbuilding-ims-system',
      projectName: 'Integrated Management System Development (Domestic Shipbuilding & Heavy Industry Engineering Firm)',
      period: '2023.11 ~ 2024.03',
      domain: 'Enterprise Integrated Management System',
      summary:
        'Participated in an internal integrated management system project, developing calendar scheduling and employee occupational health management features.',
      responsibilities: [
        'Participated in internal integrated management system development',
        'Developed calendar scheduling and employee health management features',
      ],
      techTags: ['Java', 'Spring', 'JavaScript', 'SQL'],
    },
  ],
  skills: [
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'Java business logic, server services, build tools & WAS',
      skills: [
        { name: 'Java', usage: 'work' },
        { name: 'Spring', usage: 'work' },
        { name: 'MyBatis', usage: 'work' },
        { name: 'PHP', usage: 'work' },
        { name: 'Maven', usage: 'work' },
        { name: 'Apache Tomcat', usage: 'work' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Data querying, processing, validation & procedural logic',
      skills: [
        { name: 'Oracle', usage: 'work' },
        { name: 'MS SQL Server', usage: 'work' },
        { name: 'SQL', usage: 'work' },
        { name: 'PL/SQL', usage: 'work' },
        { name: 'SQL Mapper', usage: 'work' },
      ],
    },
    {
      id: 'frontend-env',
      title: 'Frontend & Enterprise UI Platforms',
      subtitle: 'Enterprise business UI development & client platforms',
      skills: [
        { name: 'JavaScript', usage: 'work' },
        { name: 'Vue.js', usage: 'work' },
        { name: 'jQuery', usage: 'work' },
        { name: 'JSP', usage: 'work' },
        { name: 'MiPlatform320', usage: 'work' },
        { name: 'FSP', usage: 'work' },
        { name: 'XPlatform', usage: 'work' },
      ],
    },
    {
      id: 'integration',
      title: 'Integration',
      subtitle: 'External system interfaces & secure communication',
      skills: [
        { name: 'REST API', usage: 'work' },
        { name: 'JSON', usage: 'work' },
        { name: 'HTTPS', usage: 'work' },
        { name: 'SSL/TLS', usage: 'work' },
      ],
    },
    {
      id: 'vcs',
      title: 'Version Control & Collaboration',
      subtitle: 'Source control & project collaboration tooling',
      skills: [
        { name: 'CVS', usage: 'work' },
        { name: 'SVN', usage: 'work' },
        { name: 'Git', usage: 'work' },
        { name: 'Jira', usage: 'work' },
        { name: 'Confluence', usage: 'work' },
      ],
    },
    {
      id: 'enterprise-domain',
      title: 'Enterprise Domain',
      subtitle: 'Manufacturing & procurement enterprise system experience',
      skills: [
        { name: 'BOM', usage: 'work' },
        { name: 'Master Data', usage: 'work' },
        { name: 'Procurement Systems', usage: 'work' },
        { name: 'ERP Integration', usage: 'work' },
      ],
    },
    {
      id: 'ai-tools',
      title: 'AI Tools',
      subtitle: 'Generative AI-assisted implementation, refactoring & CLI workflows',
      skills: [
        { name: 'Claude', usage: 'work' },
        { name: 'AI CLI', usage: 'work' },
        { name: 'ChatGPT', usage: 'project' },
        { name: 'Gemini', usage: 'project' },
        { name: 'Antigravity', usage: 'project' },
        { name: 'Codex', usage: 'project' },
      ],
    },
    {
      id: 'automation',
      title: 'Automation',
      subtitle: 'Scheduled execution & automated feed pipelines',
      skills: [
        { name: 'GitHub Actions', usage: 'project' },
        { name: 'RSS', usage: 'project' },
      ],
    },
    {
      id: 'personal-learning',
      title: 'Coursework & Self-Study',
      subtitle: 'University lab coursework & cloud fundamentals',
      skills: [{ name: 'Microsoft Azure', usage: 'learning' }],
    },
  ],
  aiAutomation: [
    {
      id: 'handover-html-tool',
      title: 'Handover HTML Documentation Builder',
      category: 'Internal Productivity Tool · Applied in Work',
      problem:
        'Organizing and sharing screenshots, descriptions, code snippets, reference links, and file paths during task handovers was cumbersome. I defined the requirements and structure to compile handover documentation into a single, consistent HTML file.',
      solution: [
        'Identified handover pain points and directly designed the input schema and document structure',
        'Implemented the tool using generative AI and iteratively refined usability based on real handover workflows',
      ],
      features: [
        'Add categories and screen sections, and reorder items freely',
        'Register images, descriptions, code snippets, links, and paths per item',
        'Direct clipboard image paste support',
        'Live document preview and export as a standalone handover HTML file',
      ],
      techStack: ['Generative AI', 'JavaScript', 'HTML'],
      result:
        'Applied the self-planned and AI-built tool directly to real-world task handover documentation.',
    },
    {
      id: 'overseas-news-automation',
      title: 'Automated Overseas News Collection & Delivery',
      category: 'Automation Pipeline',
      problem:
        'Needed an automated way to periodically collect, translate into Korean, and receive overseas news while keeping LLM token consumption and operating costs minimal.',
      solution: [
        'Developed the collection, translation, and messaging automation workflow using Codex',
        'Configured scheduled execution via GitHub Actions without dedicated always-on server costs',
        'Designed the pipeline around a translation service to optimize LLM token usage and operational cost',
      ],
      flowSteps: [
        'GitHub Actions Schedule',
        'RSS News Collection',
        'Translation Service',
        'KakaoTalk Delivery',
      ],
      features: [
        'Scheduled batch execution via GitHub Actions',
        'Automated overseas news collection from RSS feeds',
        'Korean translation using a translation service',
        'Automated KakaoTalk message delivery',
      ],
      techStack: ['Codex', 'GitHub Actions', 'RSS', 'REST API'],
      result:
        'Built an end-to-end automated overseas news collection, translation, and KakaoTalk delivery pipeline mindful of token usage and operating costs.',
    },
  ],
  additionalAi: {
    title: 'Additional AI Utilization Experience',
    items: [
      'Configured AI CLI development environments',
      'Utilized generative AI for source code modification and daily development tasks',
    ],
  },
  projects: [
    {
      id: 'paint-mixer',
      title: 'Paint Mixer',
      period: '2026.12',
      summary:
        'A browser-based static web studio for exploring paint texture and pigment mixing. Users dispense pigments in 0.1 g increments, blend locally with a spatula or mix the entire batch, inspect color shifts, and copy color codes. I defined the feature scope, visual direction, iteration criteria, and release workflow, utilizing OpenAI Codex for iterative implementation, browser testing, and documentation.',
      problem:
        'Aimed to go beyond simple RGB color averaging by simulating layered top/bottom paint films that blend progressively where a spatula passes, while showing both sampled surface color and weight-based mixed color predictions in one interface.',
      features: [
        'Measured pigment placement via Dropper (0.1 g increments) and Paint (0.1–100.0 g at target coordinates)',
        'Two-layer (mobile/buried) pigment film model supporting Spatula local blending and Mix all agitation',
        'Color wheel, saturation/lightness controls, HEX/RGB input, and persistent recent/saved swatches in browser storage',
        'Color picker surface sampling, Mix recipe weight ratios and predicted mix color, and one-click code copy',
        'Desktop pointer & mobile touch input with WebGL 2 / Canvas 2D dual renderers and automatic fallback',
      ],
      techStack: [
        'React',
        'TypeScript',
        'Vite',
        'WebGL 2',
        'Canvas 2D',
        'Playwright',
        'GitHub Actions',
        'GitHub Pages',
        'Codex',
      ],
      architecture: {
        description:
          'A static SPA performing all pigment physics, color math, and rendering directly in the browser with no backend or database. WebGL 2 shaders (computing reflections from film thickness and surface normals) and Canvas 2D read the same pigment field, automatically falling back to Canvas 2D when WebGL is unavailable. Per-layer pigment mass fractions are tracked using weight-weighted Kubelka–Munk approximation, with nearest color names matched via Oklab distance against a custom bilingual palette. Deployed to GitHub Pages ($0 hosting) via manual release-gated GitHub Actions and verified with ESLint, 21 unit tests, and 14 Playwright Chromium E2E scenarios.',
      },
      screenshots: [
        {
          src: './images/projects/paint-mixer-workspace.png',
          alt: 'Paint Mixer main studio workspace',
          caption: 'WebGL 2 shader-rendered studio workspace showing layered pigment textures',
        },
        {
          src: './images/projects/paint-mixer-interaction.jpg',
          alt: 'Paint Mixer placement, local blending, and Mix all stages',
          caption: 'Progressive stages: pigment placement → spatula local blend → full Mix all',
        },
        {
          src: './images/projects/paint-mixer-dropper.png',
          alt: 'Paint Mixer Dropper and Mix recipe panel',
          caption: '0.1 g Dropper dispensing, surface Color picker, and Mix recipe weight ratios',
        },
      ],
      troubleshooting: [
        {
          issue: 'Full-palette re-rendering per spatula frame caused high frame latency',
          resolution:
            'Refactored rendering to update only dirty regions, reducing median processing time from 48.1 ms → 5.9 ms in Canvas 2D and 69.1 ms → 16.8 ms in WebGL 2 under matched test conditions while verifying visual parity with full redraws.',
        },
        {
          issue: 'Newly placed pigment immediately averaged with buried paint, and agitation merged layers in a single frame',
          resolution:
            'Separated the pigment field into mobile and buried layers preserving mass fractions, and split agitation into 22 incremental steps so buried pigment gradually rises during mixing.',
        },
        {
          issue: 'Highlight bands darkened above encoding limits and E2E sampling read stale pre-scroll coordinates',
          resolution:
            'Expanded luminance encoding range to eliminate highlight clipping, and updated browser tests to read coordinates immediately prior to click, passing all 14 Chromium E2E scenarios.',
        },
      ],
      githubUrl: 'https://github.com/m8crobe/paint-mixer',
      demoUrl: 'https://m8crobe.github.io/paint-mixer/',
    },
  ],
  manufacturing: {
    badge: 'Prior Manufacturing Shop-Floor Experience (~3 Years · Separate from Software Career)',
    intro:
      'Prior to transitioning into software development, I worked for approximately three years on manufacturing shop floors—primarily in camera module and electronics manufacturing, as well as semiconductor manufacturing—handling production, inspection, and defective inventory operations. Direct hands-on experience with MES and inventory reconciliation informs my understanding of manufacturing system data flows.',
    experiences: [
      'Production and inspection operations in electronics (camera modules) and semiconductor manufacturing',
      'Dedicated defective camera module inventory management within assigned production shift',
      'MES-based inventory tracking and monthly physical inventory audits',
      'Reconciliation and consistency management between physical and system inventory',
      'Defective unit rework, re-inspection, and inspection result management',
    ],
    domainBridges: [
      {
        fieldExperience: 'Electronics (camera modules) & semiconductor inspection, rework, and re-inspection',
        itContext: 'Familiarity with manufacturing terminology and operational flows around BOM (Bill of Materials), master data, and work orders',
      },
      {
        fieldExperience: 'MES-based defective inventory control, monthly physical counts, and physical vs. system reconciliation',
        itContext: 'Practical perspective on data validation logic, exception handling, and transaction integrity during external ERP integration',
      },
      {
        fieldExperience: 'Direct daily use of shop-floor MES systems as an end user',
        itContext: 'Consideration of operator workflows when improving screens to prevent input errors and supporting dual legacy/new system operations',
      },
    ],
  },
  education: [
    {
      id: 'knou-cs',
      school: 'Korea National Open University (KNOU)',
      major: 'B.S. in Computer Science',
      status: 'Enrolled',
    },
    {
      id: 'knou-biz',
      school: 'Korea National Open University (KNOU)',
      major: 'B.A. in Business Administration',
      status: 'Graduated',
    },
  ],
  certifications: [
    {
      id: 'eip',
      name: 'Engineer Information Processing',
      category: 'IT · Software',
    },
    {
      id: 'sqld',
      name: 'SQL Developer (SQLD)',
      category: 'Database',
    },
    {
      id: 'com1',
      name: 'Computer Specialist in Spreadsheet & Database Level 1',
      category: 'Office · Data',
    },
    {
      id: 'history1',
      name: 'Korean History Proficiency Test Level 1',
      category: 'General',
    },
  ],
};
