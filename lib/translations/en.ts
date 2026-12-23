const macAnalytics = {
  content:
    "Google Analytics for Firebase (Firebase Analytics) starts when you open Promptix for macOS. We use it to learn which features people use and where errors occur.\n\n" +
    "For example, the app reports whether a request succeeded, whether you copied a response, used voice input or started a subscription. Events may include a catalog template ID, the number of search results and the billing interval.\n\n" +
    "Google associates events with an app instance ID, collects device information and app and OS versions, and may estimate your location from your IP address. The Mac app disables collection of the advertising identifier (IDFA) and vendor identifier (IDFV) as well as ad personalization.\n\n" +
    "We do not send prompt text, selected or entered text, responses, audio, search terms, API keys, your name, email address, account ID or payment details to Firebase Analytics.",
  link: {
    href: "https://support.google.com/analytics/answer/11593727?hl=en",
    label: "What Google Analytics collects",
  },
};

const websiteAnalytics =
  "On promptix.app we enable analytics and advertising pixels after you accept cookies. We use Google Analytics and Yandex Metrica to measure visits. Yandex Metrica’s Session Replay can record interactions such as clicks and scrolling. We use Google Ads and the X pixel to measure ad performance, including clicks on the download button. You can change your choice under Cookie settings at the bottom of the page.\n\n" +
  "On apps.promptix.app we enable Google Analytics with your consent. Catalog events may include the page URL, search terms, Prompt App ID and, if you are signed in, your account ID. You can change your choice in the catalog’s cookie settings.";

const analyticsRetentionLink = {
  href: "https://support.google.com/analytics/answer/7667196?hl=en",
  label: "How Google Analytics data retention settings work",
};

export const en = {
  meta: {
    title: "Promptix — Turn prompts into apps",
    description:
      "Run a prompt as its own app from the Dock. Or select text and invoke AI with a shortcut in any window.",
  },

  nav: {
    promptAsApp: "Prompt as App",
    promptApps: "Prompt Apps",
    pricing: "Pricing",
    faq: "FAQ",
    terms: "Terms of service",
    privacy: "Privacy",
    demo: "Demo",
  },

  header: {
    title: "Turn prompts into apps",
    titleLine2: "From the Dock and Spotlight —",
    subtitle: "or with a shortcut in any app.",
    downloadButton: "Download for macOS",
    downloadHint: "Free to start · 7-day Pro trial",
    demoAria: "Promptix demo",
    demoClose: "Close",
    compatibility: "Works with",
    compatibilityNote: "and any OpenAI-compatible API",
  },

  heroScene: {
    appName: "Mail",
    clock: "Wed 11:46",
    toLabel: "To",
    toValue: "Team",
    subjectLabel: "Subject",
    subjectValue: "Mars flight",
    before:
      "Hello team, we has achieved important success in the Mars flight. Tests was very positive.",
    after:
      "Hello team, we have achieved important success in the Mars flight. Tests were very positive.",
    model: "Default model",
    select: "Select ↵",
    esc: "Esc ✕",
    run: "↵",
    hint: "↑↓ navigate • Enter run • Esc close",
    appField: "Text",
    appRun: "Run",
    appPin: "Pin on top",
    prompts: [
      "Translate",
      "Rewrite",
      "Improve text",
      "Fix grammar",
      "Summarize",
    ],
    destinations: ["Popover", "Rewrite", "Notification"],
  },

  useCases: {
    title: "Or in any app",
    subtitle: "select text, press a shortcut,\u00A0done.",
    placeholder: "Write a message...",
    hotkeyHint: "Press shortcut",
    list: [
      {
        title: "Fix grammar",
        description: "typos and grammar, without leaving the\u00A0window.",
        scene: {
          before: "Hi, ho a y",
          after: "Hi, how are you?",
        },
      },
      {
        title: "Translate",
        description: "the selection to any language.",
        scene: {
          before: "Hi, how are you?",
          after: "Salut, comment vas-tu ?",
        },
      },
      {
        title: "Write text",
        description: "for an email, a post, or a note from a short\u00A0prompt.",
        scene: {
          before: "write a post about GPT-5",
          after:
            "GPT-5 is out. More context, better answers — still just a chat.",
        },
      },
    ],
  },

  feature: {
    eyebrow: "Prompts",
    title: "Automate",
    titleLine2: "your routine tasks",
    form: {
      title: "Describe the task",
      subtitle: "Say what you need. Promptix writes the prompt.",
      sample: "Translate selected text to English and keep the tone",
      generate: "Generate",
      cancel: "Cancel",
      previewItems: [
        "Translate",
        "Rewrite",
        "Improve text",
        "Fix grammar",
        "Summarize",
      ],
    },
    items: [
      {
        name: "Describe the task",
        description: "and Promptix writes the\u00A0prompt.",
      },
      {
        name: "Assign a shortcut",
        description: "and run it from any\u00A0app.",
      },
      {
        name: "5 built-in prompts",
        description:
          "Translate, Rewrite, Improve text, Fix grammar, Summarize.",
      },
      {
        name: "By voice",
        description: "speak, pick a prompt, run.",
      },
    ],
  },

  apiBalance: {
    eyebrow: "Extra",
    title: "Watch the balance",
    description: "of your AI providers.",
    menu: {
      openActions: "Open actions",
      settings: "Settings",
      latestResponse: "Latest response",
      checkUpdates: "Check updates",
      quit: "Quit Promptix",
      spent: "spent",
    },
  },

  promptAsApp: {
    title: "Prompt as App,",
    description: "open, fill\u00A0in, run.",
    downloadButton: "Download for macOS",
    catalogLink: "Browse Apps catalog",
    items: [
      {
        title: "In Spotlight and the Dock",
        description: "next to your other apps.",
        soon: false,
      },
      {
        title: "Your own fields",
        description: "fill them in and run.",
        soon: false,
      },
      {
        title: "Your name and icon",
        description: "like any app on the Dock.",
        soon: false,
      },
    ],
  },

  cta: {
    title: "Start free. Try Pro for 7\u00A0days.",
    downloadButton: "Download for macOS",
  },

  plans: {
    title: "Pricing",
    subtitle: "free to start. Pro when you need more.",
    monthly: "Monthly",
    yearly: "Yearly",
    saveBadge: "Save 26%",
    popular: "Most popular",
    trial: "7-day free trial",
    finePrint:
      "Request limits apply only to Promptix models. With your own API key, requests and models are unlimited on both plans. How many Prompt-as-Apps you get still depends on the\u00A0plan.",
    packages: [
      {
        name: "Free",
        price: "$0",
        period: "/month",
        yearlyPrice: "$0",
        yearlyPeriod: "/month",
        description: "To try Promptix",
        features: [
          "15 Promptix requests a\u00A0day",
          "Up to 10,000 characters per\u00A0request",
          "1 Prompt-as-App",
          "Basic Promptix models",
          "Your own API keys — no request or model\u00A0cap",
        ],
        buttonTitle: "Download for macOS",
      },
      {
        name: "Pro",
        price: "$9.99",
        period: "/month",
        yearlyPrice: "$89",
        yearlyPeriod: "/year",
        description: "If you use AI every\u00A0day",
        features: [
          "100 Promptix requests a\u00A0day",
          "No character cap (the model’s limit still applies)",
          "Unlimited Prompt-as-Apps",
          "All Promptix models — OpenAI, Grok, and\u00A0more",
          "Your own API keys — no request or model\u00A0cap",
        ],
        buttonTitle: "Download for macOS",
      },
    ],
  },

  faq: {
    title: "FAQ",
    items: [
      {
        question: "What is Promptix?",
        answer:
          "A macOS app that runs AI in the app you’re in. Hotkey on selected text, or save a prompt as its own app. Built-in: Translate, Rewrite, Improve text, Fix grammar, Summarize — plus your own prompts.",
      },
      {
        question: "How does Promptix work?",
        answer:
          "Select text in any app, press a hotkey, pick an action. Or open a Prompt as App from Applications, Spotlight, or the Dock. Use Promptix models or your own API key.",
      },
      {
        question: "What data does Promptix send?",
        answer:
          "The model you choose processes your prompt and input. The Mac app also sends usage events to Firebase Analytics, such as running a prompt or copying a response. These events exclude your prompt, input, responses, and API keys.",
      },
      {
        question: "Can I use my own API keys from different AI services?",
        answer:
          "Yes. OpenAI, Anthropic, Google, Mistral, DeepSeek, Cohere, or any OpenAI-compatible API — including local models. With your own key, Promptix request limits don’t apply. Usage goes to your provider.",
      },
      {
        question: "Can I create custom prompts?",
        answer:
          "Yes. Save your own prompts and run them with a hotkey, or turn any of them into a Prompt as App.",
      },
      {
        question: "What is Prompt as App?",
        answer:
          "It turns a prompt into a real .app in Applications. Name it, pick an icon, open it like any Mac app. Free includes 1. Pro is unlimited.",
      },
      {
        question: "What happens if I exceed request limits on the free plan?",
        answer:
          "Promptix requests on Free reset every day (15 per day). Pro gets 100 a day, all models, and unlimited Prompt-as-Apps. Or add your own API key and skip those limits. Extra Prompt-as-Apps stay installed on Free, but they won’t open until you upgrade or delete them.",
      },
      {
        question: "Does my API key remove the Prompt-as-App limit?",
        answer:
          "No. Your key removes request and model limits. Prompt-as-App count still follows the plan: 1 on Free, unlimited on Pro.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Yes. Pro has a 7-day trial. Cancel before it ends and you stay on Free.",
      },
      {
        question: "What’s the difference between monthly and yearly Pro?",
        answer:
          "Pro is $9.99 a month or $89 a year (26% off). Same features.",
      },
    ],
  },

  footer: {
    copyright: "All rights reserved, 2026 ©",
    legal: "IP Khudyshkina O.A. INN 450125033950",
    personalDataPolicy: "Политика обработки персональных данных",
    termsOfService: "Terms of service",
    privacy: "Privacy",
    promptApps: "Prompt Apps",
    pricing: "Pricing",
    faq: "FAQ",
  },

  language: {
    switch: "Switch language",
    current: "EN",
    russian: "Русский",
    english: "English",
  },

  cookieConsent: {
    message: "Allow cookies for analytics and ad measurement?",
    settings: "Cookie settings",
    accept: "Accept",
    reject: "Decline",
  },

  terms: {
    title: "Terms of Service",
    metaTitle: "Promptix – Terms of service",
    metaDescription:
      "Terms of Service for Promptix — the macOS app, websites, and Prompt Apps catalog. License, user-published prompts, and liability.",
    backToHome: "Back to Home",
    lastUpdated: "Last updated: September 2026",
    content: {
      intro:
        "Promptix is a software service and related websites. The macOS app runs AI on selected text via a keyboard shortcut, or as a standalone Mac application (“Prompt as App”). The website apps.promptix.app is a web cabinet and public catalog where you can browse, run, save, and publish Prompt Apps. These Terms of Service (“Terms”) govern your access to and use of the Promptix application, the websites promptix.app and apps.promptix.app, and any related software or documentation (together, the “Service”). By using the Service, you acknowledge that you have read and understood these Terms and agree to be bound by them.",
      sections: [
        {
          title: "1. Introduction",
          content:
            "Promptix is a software service and related websites. The macOS app runs AI on selected text via a keyboard shortcut, or as a standalone Mac application (“Prompt as App”). The website apps.promptix.app is a web cabinet and public catalog where you can browse, run, save, and publish Prompt Apps. These Terms of Service (“Terms”) govern your access to and use of the Promptix application, the websites promptix.app and apps.promptix.app, and any related software or documentation (together, the “Service”). By using the Service, you acknowledge that you have read and understood these Terms and agree to be bound by them.",
        },
        {
          title: "2. Acceptance of Terms",
          content:
            "By installing, accessing, or using the Service in any way — including the macOS app, promptix.app, or apps.promptix.app — you accept and agree to comply with these Terms. If you do not agree with any part of these Terms, you must immediately discontinue use of the Service. You represent and warrant that you are of the age of majority in your jurisdiction and have the legal capacity to enter into these Terms. Promptix is provided by an individual developer, not a corporate entity, and references to “we,” “us,” or “our” in these Terms refer to the developer of Promptix.",
        },
        {
          title: "3. Description of the Service",
          content:
            "Promptix provides a macOS application that interacts with selected text through user-configured prompts and hotkeys. You can also save a prompt as a standalone Mac application (“Prompt as App”) and run it from Applications, Spotlight, Launchpad, or the Dock. The website apps.promptix.app is a web cabinet and catalog of Prompt Apps — named AI actions that include a title, a short description, an author, a prompt, and optional fields. On that site you may browse public listings, run a Prompt App in the browser, save apps to your Library, create and publish your own Prompt Apps, share them, and install them into the Promptix app. The Service may integrate with third-party APIs, including AI providers and authentication services. The developer does not control third-party services; data transmitted through them is subject to their terms and privacy policies. We do not guarantee the accuracy, completeness, or availability of third-party content or of Prompt Apps published by other users. Features and interfaces may change over time.",
        },
        {
          title: "4. Accounts",
          content:
            "Some catalog features require an account: saving Prompt Apps to your Library, publishing your own Prompt Apps, and running a Prompt App in the browser. You may sign in through third-party authentication providers (currently Google, GitHub, and Yandex). You are responsible for activity on your account and must not impersonate another person or misrepresent your affiliation. We may suspend or close an account if you breach these Terms.",
        },
        {
          title: "5. User Content and Prompt Apps",
          content:
            "You retain ownership of the Prompt Apps and other content you create. Prompt Apps are private by default. A Prompt App becomes public only if you turn on publication in its settings. If you publish a Prompt App, you grant Promptix a worldwide, non-exclusive, royalty-free license to host, display, distribute, and allow others to view, save, install, and run that Prompt App as part of the Service. Public listings are visible to anyone. You represent that you have the rights to publish the content and that it is lawful. You must not publish content that is illegal, infringing, deceptive, harmful, or that contains others’ confidential information. We may remove, hide, or refuse listings at our discretion, including for legal, safety, or quality reasons. Prompt Apps published by other users are their content; we do not endorse them and are not responsible for their prompts, descriptions, or results.",
        },
        {
          title: "6. License to Use",
          content:
            "Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to install and use the Promptix software on devices that you own or control, and to access the websites for their intended purpose. This license is for your personal or internal use. It does not permit you to distribute, rent, sublicense, or resell the software, or to scrape the catalog to build a competing product. Publishing and sharing Prompt Apps through the catalog is allowed as described in these Terms. You may not alter, adapt, translate, or create derivative works based on the Promptix software, or remove proprietary notices. All rights not expressly granted are reserved by the developer.",
        },
        {
          title: "7. Intellectual Property",
          content:
            "All intellectual property rights in the Promptix software, websites, branding, and documentation are owned by us or our licensors. No rights to the Service are transferred to you except for the limited license expressly granted above. “Promptix” and related logos are trademarks of the developer, and no license to use them is granted under these Terms. Your Prompt Apps remain yours, subject to the license you grant us when you publish them. You may use other users’ published Prompt Apps through the Service (browse, run, save, install) and not as a standalone redistribution outside Promptix unless the author clearly permits it.",
        },
        {
          title: "8. User Restrictions and Responsibilities",
          content:
            "You agree to use the Service only for lawful purposes and in compliance with these Terms. In particular, you must not: engage in any unlawful activity; publish or share illegal, infringing, or harmful Prompt Apps; impersonate another author; attempt to reverse engineer or tamper with the Service; upload or distribute malware; interfere with the integrity or performance of Promptix; scrape the catalog or use the Service to create a competing product; or export or use the Service in violation of export control laws. You are responsible for all activity on your devices and accounts. You agree to indemnify and hold us harmless from any claims arising out of your content, your misuse of the Service, or your violation of these Terms.",
        },
        {
          title: "9. Limitation of Liability and Disclaimers",
          content:
            "The Service is provided “AS IS” and “AS AVAILABLE”, without any warranties of any kind, whether express or implied. This includes AI-generated results and Prompt Apps published by other users. We expressly disclaim all warranties, including any implied warranties of merchantability, fitness for a particular purpose, non-infringement, and any warranties arising from course of dealing or usage. To the fullest extent permitted by law, neither the developer nor anyone else involved in creating or delivering Promptix shall be liable for any damages of any kind arising out of or related to these Terms or your use of the Service.",
        },
        {
          title: "10. Termination",
          content:
            "We reserve the right to suspend or terminate your access to the Service, close your account, or remove published Prompt Apps at any time, with or without notice, if you breach these Terms or use the Service in an unlawful manner. You may unpublish a Prompt App in its settings. If you delete your account, all of your Prompt Apps are unpublished. Upon termination, you must cease all use of the Service and delete all copies of the software from your devices.",
        },
        {
          title: "11. Changes to the Terms",
          content:
            "We may modify or update these Terms at any time by posting the revised version in the Service or on our websites. The date of the last revision will be indicated at the top of these Terms. Your continued use of the Service following any changes constitutes acceptance of the new Terms.",
        },
        {
          title: "12. Governing Law",
          content:
            "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which the developer is located, without regard to its conflict of law provisions. Any dispute arising from or relating to these Terms or your use of the Service shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.",
        },
        {
          title: "13. Contact Information",
          content:
            "If you have any questions or concerns about these Terms, or need to contact the developer, you may reach out via the contact information provided in the Promptix app or on the official website. E-mail: admin@promptix.app",
        },
      ],
    },
  },

  privacy: {
    title: "Privacy",
    metaTitle: "Promptix – Privacy",
    metaDescription:
      "Privacy Policy for Promptix: the macOS app, websites, and Prompt Apps catalog — what we collect, how AI requests are handled, and your rights.",
    backToHome: "Back to Home",
    lastUpdated: "Last updated: December 2026",
    intro:
      "Promptix (“we”, “our”, “us”) values your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Promptix application (“App”), the websites promptix.app and apps.promptix.app, and related services.",
    sections: [
      {
        title: "1. Information We Collect",
        content:
          "User-Provided Information: User Content (text you select, type, or paste to run a prompt in the App, in Prompt-as-App windows, or in the browser on apps.promptix.app); Prompt Apps you create (title, description, prompt text, optional fields; private by default); Published Prompt Apps (the same fields plus author name, shown in the public catalog only after you turn on publication in settings); Library saves (Prompt Apps you store in your account); Account Information (email address and name received from the sign-in provider — we do not collect your password); Payment Information (processed by Stripe and, where available, local payment providers; we receive limited transaction metadata). Automatically Collected Information: device type, OS version, interface language; usage statistics and error logs; truncated IP address for security and rate-limiting; cookies for sign-in, analytics, and ad measurement.",
      },
      {
        title: "1.1. Analytics in the macOS App",
        ...macAnalytics,
      },
      {
        title: "1.2. Website Analytics and Advertising",
        content: websiteAnalytics,
      },
      {
        title: "2. Cookies, Accounts, and API Keys",
        content:
          "On the websites we use cookies and similar technologies to maintain a signed-in session, especially on apps.promptix.app. You may sign in with Google, GitHub, or Yandex; those providers share the account details they are configured to send, typically an email address and name. In the macOS app, API keys you add for AI providers are stored on your device and are not collected by us. We do not sell personal data.",
      },
      {
        title: "3. How We Use Information",
        content:
          "Provide, operate, and maintain the App and websites; process and return prompt results, including when you run a Prompt App in the browser; host the public catalog and display published Prompt Apps; manage your Library; diagnose and fix errors; improve functionality, analyze usage trends, and measure ad performance on the website; manage accounts and authentication; process payments and subscriptions; and prevent abuse.",
      },
      {
        title: "4. Legal Bases (GDPR)",
        content:
          "Performance of a contract: providing and maintaining the App, websites, catalog, and account features. Legitimate interests: maintaining service security and improving user experience. With your consent we enable analytics and advertising pixels on promptix.app and analytics on apps.promptix.app. A Prompt App stays private until you make it public in its settings.",
      },
      {
        title: "5. Data Retention",
        content:
          "We process your request to generate a response. We do not keep a history of the contents of your requests or responses. Prompt Apps you create are stored in your account and are private by default. A Prompt App appears in the public catalog only after you turn on publication in its settings, and stays there until you turn publication off or delete the Prompt App. If you delete your account, all of your Prompt Apps are unpublished.\n\nPromptix logs are retained for up to 12 months unless required longer for debugging or compliance.\n\nThe settings for each Google Analytics 4 (GA4) property determine how long individual events, including Firebase Analytics events, are retained. This period does not apply to standard aggregated reports.\n\nAccount Information is retained while your account remains active, and deleted upon request or account closure.",
        link: analyticsRetentionLink,
      },
      {
        title: "6. Sharing & Disclosure",
        content:
          "We share data with: third-party AI providers (e.g., OpenAI) to process User Content when you run a prompt; Stripe and, where available, local payment providers for payment processing; OAuth providers (Google, GitHub, Yandex, and, where available, Apple) for authentication.\n\nGoogle receives macOS app usage data through Firebase Analytics. Google, Yandex, and X may receive website usage and ad measurement data as described in section 1.2.\n\nPrivate Prompt Apps are not shown in the catalog. If you make a Prompt App public in its settings, its title, description, author name, and prompt become visible to anyone. All service providers are required to adhere to applicable data protection laws (e.g., GDPR).",
      },
      {
        title: "7. International Transfers",
        content:
          "Data may be transferred and processed outside the EEA. Where applicable, we rely on Standard Contractual Clauses or equivalent safeguards to ensure lawful data transfers.",
      },
      {
        title: "8. Your Rights",
        content:
          "Depending on your jurisdiction, you may have rights including access, correction, deletion, or export of your personal data. You can unpublish a Prompt App in its settings or delete it. Deleting your account unpublishes all of your Prompt Apps. Contact us at admin@promptix.app to exercise your rights.",
      },
      {
        title: "9. Security",
        content:
          "We implement industry-standard security measures to protect your information, including encrypted connections and secure data handling practices. Do not publish confidential or personal information in a public Prompt App.",
      },
      {
        title: "10. Children",
        content:
          "Promptix is not intended for individuals under the age of 18. We do not knowingly collect personal data from children.",
      },
      {
        title: "11. Changes to This Policy",
        content:
          "We may update this Privacy Policy from time to time. If changes are material, we will notify you via the App or our websites. E-mail: admin@promptix.app",
      },
    ],
  },

  personalData: {
    title: "Personal Data Processing Policy",
    metaTitle: "Promptix – Personal Data Processing Policy",
    metaDescription:
      "How Promptix processes personal data under Russian Federal Law 152-FZ: operator details, categories, purposes, and user rights.",
    lastUpdated: "Last updated: December 2026",
    intro:
      "This Personal Data Processing Policy (the “Policy”) defines the procedure for processing and protecting personal data of users of the Promptix application and the websites promptix.app and apps.promptix.app. The Policy is prepared in accordance with Federal Law No. 152-FZ “On Personal Data”.",
    sections: [
      {
        title: "1. Operator",
        content:
          "The personal data operator is Individual Entrepreneur Olga Aleksandrovna Khudyshkina, INN 450125033950 (the “Operator”). Contact e-mail: admin@promptix.app.",
      },
      {
        title: "2. Scope",
        content:
          "This Policy applies to all personal data that the Operator may obtain from individuals when they use the Promptix application, the websites promptix.app and apps.promptix.app (including the web cabinet and Prompt Apps catalog), and related services (together, the “Services”).",
      },
      {
        title: "3. Categories of personal data",
        content:
          "The Operator may process: account data (e-mail address, name received from a sign-in provider); Prompt Apps created by the user (title, description, prompt text, optional fields; private by default); published Prompt Apps (the same fields plus the author name shown in the catalog after the user turns on publication in settings); Library saves; user content submitted for AI processing (text you select, type, or paste in the App, in Prompt-as-App windows, or in the browser); payment metadata received from payment providers (Stripe and, where available, local payment providers); technical data (device type, OS version, interface language, truncated IP address, usage statistics, error logs, and cookies for sign-in, analytics, and ad measurement).",
      },
      {
        title: "3.1. Analytics in the macOS App",
        ...macAnalytics,
      },
      {
        title: "3.2. Website Analytics and Advertising",
        content: websiteAnalytics,
      },
      {
        title: "4. Purposes of processing",
        content:
          "Personal data is processed to: provide and maintain the Services; process user requests and return prompt results, including when a Prompt App is run in the browser; host the public catalog and display published Prompt Apps; manage the user’s Library; authenticate users and manage accounts; process payments and subscriptions; ensure security and prevent abuse; diagnose errors, analyze usage, measure ad performance on the website, and improve the Services.",
      },
      {
        title: "5. Legal grounds",
        content:
          "Processing is based on: the user’s consent; performance of a contract with the user; and the Operator’s legitimate interests in securing and improving the Services, where such interests do not override the user’s rights and freedoms.",
      },
      {
        title: "6. Processing and storage",
        content:
          "Personal data is processed using automated and non-automated means. The Operator processes requests to generate responses and does not keep a history of their contents. Prompt Apps are stored in the user’s account and are private by default. A Prompt App appears in the public catalog only after the user turns on publication in its settings. If the account is deleted, all of the user’s Prompt Apps are unpublished.\n\nPromptix logs are retained for up to 12 months unless a longer period is required for security or legal compliance.\n\nThe settings for each Google Analytics 4 (GA4) property determine how long individual events, including Firebase Analytics events, are retained. This period does not apply to standard aggregated reports.\n\nAccount data is retained while the account is active and deleted upon request or account closure.",
        link: analyticsRetentionLink,
      },
      {
        title: "7. Third parties and transfers",
        content:
          "Personal data may be disclosed to: AI providers (e.g., OpenAI) to process user content; Stripe and, where available, local payment providers for payment processing; and OAuth providers (Google, GitHub, Yandex, and, where available, Apple) for authentication.\n\nGoogle receives macOS app usage data through Firebase Analytics. Google, Yandex, and X may receive website usage and ad measurement data as described in section 3.2.\n\nPrivate Prompt Apps are not shown in the catalog. If the user makes a Prompt App public in its settings, it becomes visible to anyone. Data may be transferred outside the Russian Federation where necessary to provide the Services, subject to applicable safeguards.",
      },
      {
        title: "8. Data subject rights",
        content:
          "You may request access to, correction, or deletion of your personal data, withdraw consent, and receive information about processing. You can unpublish a Prompt App in its settings. Deleting your account unpublishes all of your Prompt Apps. To exercise your rights, contact admin@promptix.app. The Operator will respond within the time limits set by applicable law.",
      },
      {
        title: "9. Security measures",
        content:
          "The Operator applies organizational and technical measures to protect personal data, including encrypted connections and secure data handling practices, aimed at preventing unauthorized access, alteration, disclosure, or destruction of personal data.",
      },
      {
        title: "10. Children’s data",
        content:
          "Promptix is not intended for individuals under 18. The Operator does not knowingly collect personal data from children.",
      },
      {
        title: "11. Policy updates",
        content:
          "The Operator may update this Policy from time to time. The current version is published on this page. Material changes may be communicated via the application or website. E-mail: admin@promptix.app.",
      },
    ],
  },

  demo: {
    title: "How to use it",
    metaTitle: "Promptix – Demo",
    metaDescription:
      "Promptix demo: install on macOS, grant Accessibility, then translate or write text with a hotkey.",
    backToHome: "Back to Home",
    intro: "Before you start:",
    setup: {
      installed: {
        title: "1 — Installed",
        description: "Promptix is installed",
      },
      running: {
        title: "2 — Running",
        description: "Promptix is running in the background",
      },
      permissions: {
        title: "3 — Permissions",
        description: "Accessibility is on for Promptix",
      },
    },
    useCasesTitle: "Try it",
    translation: {
      title: "Translate",
      instruction: "Select the text, press ⌘ + ^, and pick Translate:",
      sample: "안녕하세요, 어떻게 지내세요?",
    },
    generate: {
      title: "Write text",
      instruction:
        "Type something like “Write about AI”, select it, press ⌘ + ^, then pick “Text as Prompt”:",
      placeholder: "Write about AI",
    },
  },

  pricingPage: {
    metaTitle: "Promptix – Pricing",
    metaDescription:
      "Promptix pricing: Free with 15 requests/day and 1 Prompt-as-App, or Pro at $9.99/mo or $89/year. 7-day free trial.",
  },
};

export type Translation = typeof en;
