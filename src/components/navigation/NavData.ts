// Auto-generated from AEObility -IA & SLM.csv - DO NOT EDIT DIRECTLY
export interface NavItemL2 {
  title: string;
  href: string;
  description?: string;
  entityName: string;
  isServicePillar?: boolean;
  isKnowledgeCapsule?: boolean;
  corridors?: Array<'phone' | 'scan' | 'blueprint' | 'contact'>;
}

export interface NavItemL1 {
  title: string;
  href?: string;
  children?: NavItemL2[];
}

export interface SubNavPillItem {
  title: string;
  url: string;
}

export const NAVIGATION_DATA: NavItemL1[] = [
  {
    "title": "Services",
    "href": "/services",
    "children": [
      {
        "title": "AEO & SEO",
        "href": "/services/aeo",
        "description": "Australia's specialist AEO consultancy for Answer Engine Optimisation and entity schema graph architecture. Fixed-scope sprints from $495.",
        "entityName": "Canonical AEO Hub",
        "isServicePillar": true,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "contact"
        ]
      },
      {
        "title": "AI Search Marketing",
        "href": "/services/ai-search-marketing",
        "description": "AI search marketing in Perth and Australia. Structure brand facts and schema so Google AI, ChatGPT, and Perplexity cite your services.",
        "entityName": "AI Search Marketing",
        "isServicePillar": true,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "blueprint",
          "contact"
        ]
      },
      {
        "title": "Local Business GEO",
        "href": "/services/aeo/local-business",
        "description": "Fix inconsistent business facts, missing suburb schema, and location gaps across Google Search, Maps, and AI answers. Sprints from $495.",
        "entityName": "AEO for Local Businesses",
        "isServicePillar": true,
        "isKnowledgeCapsule": false,
        "corridors": [
          "phone",
          "scan",
          "contact"
        ]
      },
      {
        "title": "GEO Marketing",
        "href": "/services/geo-marketing",
        "description": "Structured GEO services for Australian businesses. Align brand entities across ChatGPT, Perplexity, and Google AI Overviews with zero agency lock-in.",
        "entityName": "Generative Engine Optimisation (GEO) Services",
        "isServicePillar": true,
        "isKnowledgeCapsule": false,
        "corridors": [
          "phone",
          "scan",
          "contact"
        ]
      },
      {
        "title": "Ecommerce AEO",
        "href": "/services/aeo/shopify",
        "description": "Shopify e-commerce Answer Engine Optimisation: refactor Liquid templates, Merchant Center feeds, and product schema graphs. Sprints from $495.",
        "entityName": "AEO for Shopify",
        "isServicePillar": true,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "blueprint",
          "contact"
        ]
      },
      {
        "title": "AI Strategy",
        "href": "/services/aeo/procedures",
        "description": "Actionable Answer Engine Optimisation procedures covering atomic answer blocks, nested JSON-LD schema, entity authority, and RAG retrieval.",
        "entityName": "Best AEO Strategies",
        "isServicePillar": true,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "blueprint",
          "contact"
        ]
      }
    ]
  },
  {
    "title": "Packages",
    "href": "/solutions",
    "children": [
      {
        "title": "AEO Packages",
        "href": "/solutions",
        "description": "Transparent AEO solutions, fixed-scope $995 Blueprints, and rapid schema implementation sprints for Australian SMBs with zero lock-in.",
        "entityName": "AEO Packages",
        "isServicePillar": false,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "contact"
        ]
      },
      {
        "title": "Strategic Blueprint",
        "href": "/solutions/aeo-blueprint",
        "description": "Get a full technical AEO audit and 90-day roadmap for $995 AUD, with 100% of your Blueprint fee credited toward eligible implementation sprints.",
        "entityName": "Strategic Blueprint",
        "isServicePillar": false,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "blueprint",
          "contact"
        ]
      },
      {
        "title": "AEO Sprints",
        "href": "/solutions/aeo-sprint",
        "description": "Focused, fixed-scope implementation for your website, structured data and priority service pages. Micro-Sprints from $495 AUD ex. GST.",
        "entityName": "AEO Sprints",
        "isServicePillar": false,
        "isKnowledgeCapsule": false,
        "corridors": [
          "scan",
          "blueprint",
          "contact"
        ]
      }
    ]
  },
  {
    "title": "Knowledge Hub",
    "href": "/knowledge-hub",
    "children": [
      {
        "title": "Articles",
        "href": "/knowledge-hub/articles",
        "description": "Read technical articles on Answer Engine Optimisation (AEO), Generative Engine Optimisation (GEO), schema graphs, and AI search retrieval.",
        "entityName": "Articles Index",
        "isServicePillar": false,
        "isKnowledgeCapsule": true,
        "corridors": [
          "scan",
          "contact"
        ]
      },
      {
        "title": "Guides",
        "href": "/knowledge-hub/guides",
        "description": "Access industry-standard technical guides on Answer Engine Optimisation (AEO), vector search architecture, RAG dilution mitigation, and entity authority.",
        "entityName": "Guides",
        "isServicePillar": false,
        "isKnowledgeCapsule": true,
        "corridors": [
          "scan",
          "contact"
        ]
      },
      {
        "title": "Case Studies",
        "href": "/knowledge-hub/case-studies",
        "description": "Explore real-world case studies demonstrating how structural search optimisation, schema markup, and intent alignment drive organic growth and revenue.",
        "entityName": "Case Studies",
        "isServicePillar": false,
        "isKnowledgeCapsule": true,
        "corridors": [
          "scan",
          "contact"
        ]
      },
      {
        "title": "Tutorials",
        "href": "/knowledge-hub/tutorials",
        "description": "Explore step-by-step technical tutorials on Answer Engine Optimisation (AEO), vector semantic density, entity mapping, and on-page entity density.",
        "entityName": "Technical Tutorials",
        "isServicePillar": false,
        "isKnowledgeCapsule": true,
        "corridors": [
          "scan",
          "contact"
        ]
      }
    ]
  },
  {
    "title": "About",
    "href": "/about"
  },
  {
    "title": "Contact",
    "href": "/contact"
  }
];

export const FOOTER_NAVIGATION: NavItemL2[] = [
  {
    "title": "Privacy Policy",
    "href": "/privacy",
    "description": "Learn how AEObility protects your personal information in accordance with the Australian Privacy Principles (APPs) under the Privacy Act 1988 (Cth).",
    "entityName": "Privacy Policy",
    "isServicePillar": false,
    "isKnowledgeCapsule": false,
    "corridors": [
      "scan",
      "contact"
    ]
  },
  {
    "title": "Terms of Service",
    "href": "/terms",
    "description": "Review the terms and conditions governing the AEObility website, AI visibility diagnostic tools, fixed-scope sprints, and consultancy services.",
    "entityName": "Terms of Service",
    "isServicePillar": false,
    "isKnowledgeCapsule": false,
    "corridors": [
      "scan",
      "contact"
    ]
  }
];

export const HUB_SUBNAV_MAPS: Record<string, SubNavPillItem[]> = {
  "aeo": [
    {
      "title": "AEO Hub",
      "url": "/services/aeo"
    },
    {
      "title": "What is AEO?",
      "url": "/services/aeo/definition"
    },
    {
      "title": "AEO vs SEO",
      "url": "/services/aeo/comparison"
    },
    {
      "title": "Best Strategies",
      "url": "/services/aeo/procedures"
    },
    {
      "title": "Constraints",
      "url": "/services/aeo/constraints"
    },
    {
      "title": "Costs & Timing",
      "url": "/services/aeo/costs-timing"
    },
    {
      "title": "Shopify AEO",
      "url": "/services/aeo/shopify"
    },
    {
      "title": "Local Business",
      "url": "/services/aeo/local-business"
    }
  ],
  "services": [
    {
      "title": "Services Hub",
      "url": "/services"
    },
    {
      "title": "AEO & SEO",
      "url": "/services/aeo"
    },
    {
      "title": "AI Search Marketing",
      "url": "/services/ai-search-marketing"
    },
    {
      "title": "Local Business GEO",
      "url": "/services/aeo/local-business"
    },
    {
      "title": "GEO Marketing",
      "url": "/services/geo-marketing"
    },
    {
      "title": "Ecommerce AEO",
      "url": "/services/aeo/shopify"
    },
    {
      "title": "AI Strategy",
      "url": "/services/aeo/procedures"
    }
  ],
  "knowledgeHub": [
    {
      "title": "Knowledge Hub",
      "url": "/knowledge-hub"
    },
    {
      "title": "AI SEO Tools",
      "url": "/knowledge-hub/ai-seo-tools"
    },
    {
      "title": "What is AEO?",
      "url": "/knowledge-hub/what-is-aeo"
    },
    {
      "title": "Articles",
      "url": "/knowledge-hub/articles"
    },
    {
      "title": "Guides",
      "url": "/knowledge-hub/guides"
    },
    {
      "title": "Case Studies",
      "url": "/knowledge-hub/case-studies"
    },
    {
      "title": "Tutorials",
      "url": "/knowledge-hub/tutorials"
    }
  ],
  "solutions": [
    {
      "title": "Packages Overview",
      "url": "/solutions"
    },
    {
      "title": "AEO Blueprint",
      "url": "/solutions/aeo-blueprint"
    },
    {
      "title": "AEO Sprints",
      "url": "/solutions/aeo-sprint"
    },
    {
      "title": "GEO Services",
      "url": "/services/geo-marketing"
    },
    {
      "title": "Visibility Scan",
      "url": "/diagnostic"
    }
  ]
};
