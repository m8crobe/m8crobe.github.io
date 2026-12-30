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
      {
        label: 'Cloud & Deployment',
        value: 'AI-Assisted Web Service Build & Deployment',
        detail: 'AWS EC2 · AWS Amplify · GitHub Pages · GitHub Actions',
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
      'Since September 2023, I have developed enterprise business systems in Java across manufacturing domains including BOM (Bill of Materials) and master data management, procurement system conversion, and external ERP integration, alongside approximately three years of prior manufacturing shop-floor experience.',
    secondaryParagraph:
      'Beyond building internal workflow tools and automation with generative AI, I have planned, built, and deployed personal web services—including an AI-powered operational analysis chatbot—using AWS EC2, AWS Amplify, and GitHub Pages as I expand my engineering capabilities.',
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
        title: 'Generative AI Workflow Improvement & Cloud Service Deployment',
        description:
          'Built an internal handover HTML builder and automated news pipeline, and expanded into planning, iterating, and deploying personal web services (including an AI operational chatbot) via AWS EC2, AWS Amplify, and GitHub Pages while growing toward Manufacturing IT, Engineering, and DX/AX.',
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
        { name: 'Flow', usage: 'work' },
        { name: 'Slack', usage: 'work' },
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
      id: 'cloud-deployment',
      title: 'Cloud & Deployment',
      subtitle: 'Personal web service hosting & deployment (direct account setup with AI-assisted configuration)',
      skills: [
        { name: 'AWS EC2', usage: 'project' },
        { name: 'AWS Amplify', usage: 'project' },
        { name: 'GitHub Pages', usage: 'project' },
        { name: 'GitHub Actions', usage: 'project' },
      ],
    },
    {
      id: 'personal-learning',
      title: 'Coursework & Self-Study',
      subtitle: 'Training, coursework, and hands-on lab practice',
      skills: [
        { name: 'Python', usage: 'learning' },
        { name: 'Microsoft Azure', usage: 'learning' },
      ],
    },
    {
      id: 'bi-visualization',
      title: 'BI & Visualization',
      subtitle: 'Certified in Business Information Visualization',
      skills: [{ name: 'Tableau', usage: 'certified' }],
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
      title: 'Overseas News Collection, Translation & Delivery Pipeline',
      category: 'Automation Pipeline',
      problem:
        'Automated periodic overseas news collection, Korean translation, and delivery without always-on server costs or excessive LLM token usage.',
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
      id: 'hotelflow-ax',
      title: 'HotelFlow AX — Real-Time Operational Data AI Analytics Chatbot',
      period: '2026.12',
      tagline:
        '“Why was revenue lower than yesterday?” — Real-time operational data inquiry, comparison, and root-cause analysis from a single sentence.',
      summary:
        'An AI chatbot that queries, compares, and analyzes live virtual operational data—including reservations, rooms, payments, revenue, and housekeeping with randomized events—through natural language. Built a 25-room live virtual hotel environment separating AI responsibilities (natural-language understanding, tool selection, explanation) from backend responsibilities (business rules, monetary calculations, permissions, budget controls), implemented with generative AI and deployed on AWS EC2.',
      spotlightDialogue: {
        title: 'Early-Test Multi-Turn AI Chatbot Case — Christmas Eve Revenue Drop Analysis',
        subtitle:
          'Based on early live-test logs (updated metric names & server-verified deltas · distinct from the newer capture showing room revenue -48.1%)',
        turns: [
          {
            question: 'Dec 24 revenue',
            answer:
              'Net collected amount on Dec 24 was 2,481,600 KRW (gross payments 3,035,600 KRW minus refunds 554,000 KRW).',
            routeBadge: 'Direct Period Stats · 104 ms',
          },
          {
            question: 'Compare with the previous day',
            answer:
              'Decreased by 2,261,400 KRW (47.7%) compared with Dec 23 (4,743,000 KRW).',
            routeBadge: 'Gemini API · Multi-Turn Context',
          },
          {
            question: 'Why? It’s Christmas Eve.',
            answer:
              'Occupancy on Dec 24 was 88%, higher than the prior day (76%). However, because stay dates and payment dates differ, same-day cash collection can be lower even when room utilization is high.',
            routeBadge: 'Gemini API · Root-Cause Analysis',
          },
        ],
        takeaway:
          'Key Improvement: Real testing revealed that aggregation basis directly affects analysis accuracy. Separated stay-date room revenue from payment-date net collection so the AI distinguishes both metrics clearly.',
      },
      userRoles: [
        'Defined enterprise lookup/analysis bottlenecks and planned the AX service scenario',
        'Set role boundaries between the AI chatbot and backend business rules',
        'Conducted live dialogue testing, uncovering chatbot rule limits and metric definition gaps to drive refinements',
        'Defined AI API budget caps, free-tier/rule fallback policies, and per-user data isolation requirements',
        'Iteratively built, verified, and deployed the service on AWS EC2 using generative AI',
      ],
      features: [
        '12 read-only Spring AI Tool Calling functions for live occupancy, reservations, revenue, housekeeping bottlenecks, check-in delay risks, and Policy RAG',
        'Context-preserving multi-turn dialogue with strict separation between AI (intent, tool choice, explanation) and backend (rules, exact math, access control)',
        'Cost optimization: zero-cost server responses for simple lookups, Gemini API for complex analysis, concurrency-safe budget reservation/settlement, and automatic paid → free API → rule fallback',
        'Per-user isolated virtual hotel sandboxes, prompt-injection & sensitive-data safeguards, tool audit logs, and per-user rate limits',
        'Discrete Event Simulation (DES) with 7 room types, 25 rooms, 1-year baseline stats, crisis triggers, and live SSE dashboard updates',
      ],
      system: {
        overview:
          'Implemented and deployed via generative AI on Spring AI 1.1, Gemini API, Java 21 / Spring Boot, React / TypeScript, PostgreSQL (Flyway), and AWS EC2 with Docker Compose & Caddy. Verified with 176 passing backend automated tests, 12 read-only tools, 3,620 historical statistics parity checks (0 mismatches), and security/isolation/fallback tests.',
        architectureSteps: [
          'Natural-Language Query',
          'Direct Server / Spring AI · Gemini',
          '12 Read-Only Tool Calls',
          'Backend Math · Auth · Cost Guard',
          'PostgreSQL · DES/SSE · AWS EC2',
        ],
        architectureDiagram: {
          title: 'System Architecture (Routing · Branching · Guardrails)',
          entrySteps: [
            { label: 'Browser', detail: 'React · TypeScript' },
            { label: 'Caddy / AWS EC2', detail: 'Docker Compose' },
            { label: 'Spring Boot Backend', detail: 'Routing · Rules & Exact Math', accent: 'primary' },
          ],
          branches: [
            {
              condition: 'Simple Lookup',
              nodes: [{ label: 'Direct PostgreSQL Query', detail: '$0 External API Cost', accent: 'secondary' }],
            },
            {
              condition: 'Complex Analysis',
              bidirectional: true,
              nodes: [
                { label: 'Spring AI · Gemini API', detail: 'Intent & Tool Selection' },
                { label: '12 Read-Only Tool Calls', detail: 'Auth Guard · Policy RAG' },
                { label: 'PostgreSQL', detail: '25-Room DES · Live SSE' },
              ],
            },
          ],
          guardrail: {
            label: 'Shared Guardrails',
            items: ['Per-User Sandbox Isolation', 'Budget Reservation & Settlement', 'Auto Free/Rule Fallback'],
          },
          decisionsTitle: 'Key Design Decisions',
          decisions: [
            'Simple vs. Complex Routing: Served clear numerical lookups directly from PostgreSQL ($0, low latency) and delegated multi-factor reasoning to LLM to balance speed and API cost.',
            'Metric Basis Separation: Early tests showed aggregation basis directly skewed revenue explanations, leading to clear separation of stay-date room revenue vs. payment-date net collection.',
            'Sandbox Isolation & Budget Guard: Isolated virtual hotel data per user and applied concurrency-safe budget reservation with multi-stage free/rule fallback for public access.',
          ],
        },
        technicalHighlights: [
          'Strict AI vs. backend responsibility split: backend computes all monetary totals and enforces permissions while AI handles intent and explanation',
          'Real-time token/cost tracking, budget reservation against concurrent spikes, model price sync, and multi-stage paid/free/rule fallback',
          '12 read-only operational tools, per-user sandbox isolation, prompt-injection defense, and security audit logging',
          'Verification: 176 backend automated tests passed, 3,620 historical stats matched with 0 discrepancies, and browser E2E checks passed',
        ],
        techStack: [
          'Spring AI 1.1',
          'Gemini API',
          'Java 21',
          'Spring Boot',
          'Spring Security',
          'MyBatis',
          'React',
          'TypeScript',
          'PostgreSQL',
          'Flyway',
          'SSE',
          'AWS EC2',
          'Docker Compose',
          'Caddy',
        ],
        techNote:
          'Includes technologies selected and implemented via generative AI; separated from personal core enterprise SI skills.',
      },
      screenshots: [
        {
          src: './images/projects/hotelflow-chatbot.png',
          alt: 'HotelFlow AX AI analysis chatbot multi-turn conversation',
          caption: 'AI Analysis Chatbot — multi-turn revenue comparison (direct lookup · $0 · 29–33 ms) → root-cause analysis (paid API · cost/tokens & data-limit notice)',
        },
        {
          src: './images/projects/hotelflow-dashboard.png',
          alt: 'HotelFlow AX live operations dashboard',
          caption: 'Live Operations Dashboard — 25-room occupancy, room status & DES controls',
        },
        {
          src: './images/projects/hotelflow-usage.png',
          alt: 'HotelFlow AX AI API usage, budget cap, and fallback screen',
          caption: 'AI API Status — monthly budget threshold, synced model pricing, fallback mode controls, and audit log',
        },
      ],
      troubleshooting: [
        {
          issue:
            'Strict server keyword checks and rigid output validation blocked natural follow-ups (e.g., short phrasing), made answers sensitive to spacing, and discarded paid LLM responses on schema mismatch',
          aiApproach:
            'Used generative AI to route only clear simple lookups directly in the server while delegating varied phrasing and complex questions to AI, keeping permissions, calculations, and cost limits enforced server-side',
          result:
            'Improved natural multi-turn follow-up handling and reduced discarded paid responses while preserving numerical reliability and conversational flexibility',
        },
        {
          issue:
            'During early testing on Christmas Eve (Dec 24), occupancy rose to 88% (from 76%), yet same-day net collection fell 47.7%, creating ambiguity in revenue analysis',
          aiApproach:
            'Identified the metric aggregation discrepancy during live tests and used generative AI to separate stay-date room revenue from payment-date net collection (verified across 3,620 historical records)',
          result:
            'Enabled the AI to distinguish stay-date vs. payment-date metrics cleanly, confirming that domain data modeling underpins accurate AI analysis',
        },
        {
          issue:
            'Risk of concurrent API budget overruns, prompt injection, and cross-user data leakage in a public interactive demo',
          aiApproach:
            'Used generative AI to add concurrency-safe budget reservation/settlement, automatic paid → free API → rule fallback, per-user sandboxes, 12 read-only tools, and audit logs',
          result:
            'Passed all 176 backend automated tests and security/isolation/fallback verification, running live as a public experience on AWS EC2',
        },
      ],
      demoUrl: 'https://hotelflow-ax.duckdns.org',
      githubUrl: 'https://github.com/m8crobe/hotel-flow',
    },
    {
      id: 'paint-mixer',
      title: 'Paint Mixer — Paint Mixing Simulator',
      period: '2026.12',
      tagline: 'Bottleneck-profiled dirty-region rendering optimization & automated testing',
      summary:
        'A browser-based web application for visually exploring pigment mixing and color transitions. I defined the feature scope and visual direction, used Codex for iterative implementation and refinement, and published the service on GitHub Pages.',
      userRoles: [
        'Service concept and feature planning',
        'Defining paint mixing interactions and visual direction',
        'Feature implementation using generative AI',
        'Inspecting results and requesting iterative refinements',
        'Utilizing static web deployment workflows',
      ],
      features: [
        'Weight-based pigment placement (0.1 g–100.0 g via Dropper and Paint tools)',
        'Local spatula blending and full-batch agitation (Mix all)',
        'Two-layer (top/bottom) layered paint mixing behavior',
        'Surface color sampling and HEX/RGB inspection & copy',
        'Mix recipe showing weight ratios and predicted blended color',
        'Desktop pointer and mobile touch input support',
      ],
      system: {
        overview:
          'A static SPA running entirely in the browser with no backend or database, implemented and iterated with Codex and deployed via GitHub Actions and GitHub Pages. WebGL 2, Canvas 2D rendering, color-mixing algorithms, and Playwright tests were applied to the project through generative AI.',
        architectureSteps: [
          'User Input (Pointer · Touch)',
          'Two-Layer Pigment Model',
          'WebGL 2 / Canvas 2D Render',
          'Unit & Playwright Tests',
          'GitHub Actions → GitHub Pages',
        ],
        technicalHighlights: [
          'WebGL 2 shader and Canvas 2D dual renderers with automatic fallback',
          'Two-layer pigment model with weight-weighted color mixing approximation (Kubelka–Munk · Oklab)',
          '21 unit tests and 14 Playwright Chromium E2E scenarios',
          'Static deployment to GitHub Pages via manual release GitHub Actions workflow',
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
        techNote:
          'Includes technologies selected and implemented via generative AI (Codex); separated from personal core skills.',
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
          issue: 'Full-palette re-rendering on every spatula frame caused high frame latency',
          aiApproach:
            'Used Codex to apply dirty-region partial rendering updates instead of full redraws',
          result:
            'Reduced median processing time from 48.1 ms → 5.9 ms in Canvas 2D and 69.1 ms → 16.8 ms in WebGL 2 under matched test conditions with verified visual parity',
        },
        {
          issue:
            'Newly placed pigment averaged immediately with buried paint, and agitation merged layers in a single frame',
          aiApproach:
            'Used generative AI to split the pigment field into top/bottom layers and break agitation into 22 incremental steps',
          result:
            'Preserved fresh surface color on placement while allowing buried pigment to emerge gradually during mixing',
        },
        {
          issue:
            'Highlight bands darkened above luminance limits and browser E2E tests sampled stale pre-scroll coordinates',
          aiApproach:
            'Used generative AI to widen luminance encoding range and re-read click coordinates immediately before sampling in E2E tests',
          result:
            'Resolved highlight band clipping and passed all 21 unit tests and 14 Playwright Chromium E2E scenarios',
        },
      ],
      demoUrl: 'https://m8crobe.github.io/paint-mixer/',
      githubUrl: 'https://github.com/m8crobe/paint-mixer',
    },
    {
      id: 'fruit-archive',
      title: 'Fruit Archive — Scheduled Data Pipeline Fruit Archive',
      period: '2026.12',
      tagline: 'Scheduled automated public/external API ingestion pipeline & market price/variety integrity',
      summary:
        'A web service built on a scheduled automated public and external API ingestion pipeline for exploring domestically distributed fruits, varieties, market prices, and search popularity. I defined the service purpose and requirements and utilized generative AI to implement the application, structure automated data ingestion, and deploy on AWS Amplify.',
      userRoles: [
        'Service planning and requirements definition',
        'Setting core feature scope and user experience direction',
        'Iterative feature implementation and refinement using generative AI',
        'Reviewing outputs and requesting targeted improvements',
        'Setting cost-conscious service operation direction',
        'AWS account registration and service connection',
        'Deploying the service using generative AI',
      ],
      features: [
        'Scheduled automated data ingestion pipeline from public APIs (aT/KAMIS, KSVS) and external search APIs',
        'Directory of 50 fruit kinds and 175 varieties with 110 verified real photos (plus 2 labeled AI reference images)',
        'Variety characteristics, breeding lineage, and market price inquiry',
        'Search popularity sorting powered by Naver Search Ad API (175 varieties)',
        'Price unit conversion (standard pack, 100 g, 1 kg, per unit) and 90-day price trend graph',
        'Side-by-side variety comparison and monthly seasonal fruit calendar',
        'Live data collection status and automation history dashboard (Data Lab)',
      ],
      system: {
        overview:
          'Implemented and deployed with generative AI on Next.js, Serverless PostgreSQL 17, and AWS Amplify Gen 3 (Basic free plan, eu-north-1). Currently operating without additional infrastructure fees within the plan’s usage thresholds (1 GB DB, 100 GB/month transfer, overages disabled by default; not guaranteed free permanently). The technical architecture below was applied through generative AI.',
        architectureSteps: [
          'Public & External APIs',
          'Python Collectors · AI Agent',
          'POST /api/ingest',
          'PostgreSQL 17 (RLS)',
          'Next.js · AWS Amplify Gen 3',
        ],
        architectureDiagram: {
          title: 'Scheduled Data Ingestion Pipeline Architecture',
          entrySteps: [
            { label: 'Public & External APIs', detail: 'aT/KAMIS · KSVS · Search API' },
            { label: 'Python Collector · AI Agent', detail: 'Scheduled Auto-Ingestion' },
            { label: 'POST /api/ingest', detail: 'Bearer · JSON Schema Check' },
            {
              label: 'Serverless PostgreSQL 17',
              detail: '27-Table RLS · Date-Keyed Idempotent UPSERT',
              accent: 'primary',
            },
          ],
          consumerNode: {
            relation: 'Read-Only Access (anon SELECT)',
            node: {
              label: 'Next.js · AWS Amplify Gen 3',
              detail: 'Catalog · 90-Day Price Chart · Data Lab',
              accent: 'secondary',
            },
          },
          decisionsTitle: 'Key Design Decisions',
          decisions: [
            'Write Boundary & RLS Separation: Restricted public reads to anon SELECT via RLS while channeling all ingestion writes through /api/ingest with Bearer auth and JSON Schema validation.',
            'Price-Type Split & Idempotent UPSERT: Separated public average vs. retail prices and applied observation-date UPSERT so repeated scheduled runs never duplicate time-series rows.',
          ],
        },
        technicalHighlights: [
          'Relational database schema across 27 tables (Serverless PostgreSQL 17)',
          'Row-Level Security (RLS) restricting public access to read-only SELECT',
          'Restricted write API (/api/ingest) with Bearer authentication and JSON Schema validation',
          'Idempotent UPSERT to prevent duplicate time-series records and SQL migration-based data transfer (14 migrations)',
          'External API data collection/normalization, scheduled Antigravity Cloud Automations, and Preview/Production setup',
        ],
        techStack: [
          'Next.js',
          'React',
          'TypeScript',
          'PostgreSQL',
          'Python',
          'AWS Amplify',
          'Public APIs',
          'Naver Search Ad API',
          'Antigravity',
        ],
        techNote:
          'Includes technologies selected and implemented via generative AI; separated from personal core skills.',
      },
      screenshots: [
        {
          src: './images/projects/fruit-archive-home.png',
          alt: 'Fruit Archive main page',
          caption: 'Main page — archive spotlight, 175-variety catalog, and recently priced fruits',
        },
        {
          src: './images/projects/fruit-archive-price.png',
          alt: 'Fruit Archive 90-day variety price trend chart',
          caption: 'Variety price trend — 90-day graph with 100 g, 1 kg, and per-unit conversion',
        },
        {
          src: './images/projects/fruit-archive-datalab.png',
          alt: 'Fruit Archive Data Lab live operations dashboard',
          caption: 'Data Lab — Live PostgreSQL 17 metrics & scheduled ingestion history',
        },
      ],
      troubleshooting: [
        {
          issue:
            'Processed-product filter misclassified a region name ("Sancheong") as fruit syrup, and generic/brand homonyms polluted search popularity rankings',
          aiApproach:
            'Used generative AI to apply suffix context regex and a protected variety list, and cleaned top search keywords to specific variety names for re-collection',
          result:
            'Verified 18/18 accuracy on the processed-product filter and obtained clean search volume metrics across all 175 varieties',
        },
        {
          issue:
            'Risk of mixing public average retail prices (aT/KAMIS) with consumer retail listings and duplicate/overwritten multi-date time-series imports',
          aiApproach:
            'Used generative AI to separate price types at the schema level and extend ingestion with date-keyed idempotent UPSERT logic',
          result:
            'Stored 755 price/status records across 27 priced varieties (including 722 aT/KAMIS public retail entries) without duplicates to power the 90-day trend chart',
        },
        {
          issue:
            'Securing copyright-verified photos matching Korean-native varieties and migrating data cleanly from Preview to Production',
          aiApproach:
            'Used generative AI to cross-check KOGL Type 1 and Wikimedia Commons metadata and run a 14-migration SQL transfer workflow',
          result:
            'Held back 28 uncertain photos, published 110 verified real photos (63%) plus 2 labeled AI reference images, and deployed Production with Preview parity',
        },
      ],
      demoUrl: 'https://fruit-archive.amplify.app/',
      githubUrl: 'https://github.com/m8crobe/fruit-archive',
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
      id: 'bis',
      name: 'Business Intelligence Specialist',
      category: 'BI · Data Visualization',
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
