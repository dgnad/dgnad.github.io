// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-thesis-topics",
          title: "thesis topics",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/thesis_topics/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-tools",
          title: "tools",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/tools/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-joined-heidelberg-university-as-a-lecturer-akademischer-rat",
          title: 'I joined Heidelberg University as a lecturer (Akademischer Rat).',
          description: "",
          section: "News",},{id: "news-our-paper-axsat-bringing-axioms-to-sat-planning-got-accepted-at-jelia-2025",
          title: 'Our paper “AxSAT - Bringing Axioms to SAT Planning” got accepted at JELIA...',
          description: "",
          section: "News",},{id: "news-our-paper-combining-heuristics-and-transition-classifiers-in-classical-planning-got-accepted-at-ecai-2025",
          title: 'Our paper “Combining Heuristics and Transition Classifiers in Classical Planning” got accepted at...',
          description: "",
          section: "News",},{id: "news-our-paper-interactive-exploration-of-plan-spaces-got-accepted-at-kr-2025",
          title: 'Our paper “Interactive Exploration of Plan Spaces” got accepted at KR 2025.',
          description: "",
          section: "News",},{id: "news-our-system-demonstration-graphical-navigation-in-solution-spaces-using-planpilot-got-accepted-at-icaps-2025",
          title: 'Our system demonstration “Graphical Navigation in Solution Spaces using PlanPilot” got accepted at...',
          description: "",
          section: "News",},{id: "news-i-obtained-my-habilitation-from-heidelberg-university",
          title: 'I obtained my habilitation from Heidelberg University.',
          description: "",
          section: "News",},{id: "news-our-paper-managing-infinite-abstractions-in-numeric-pattern-database-heuristics-got-accepted-at-aaai-2026",
          title: 'Our paper “Managing Infinite Abstractions in Numeric Pattern Database Heuristics” got accepted at...',
          description: "",
          section: "News",},{id: "news-our-paper-domain-model-acquisition-from-binary-traces-got-accepted-at-icaps-2026",
          title: 'Our paper “Domain Model Acquisition From Binary Traces” got accepted at ICAPS 2026....',
          description: "",
          section: "News",},{id: "news-we-have-two-papers-accepted-at-socs-2026",
          title: 'We have two papers accepted at SoCS 2026.',
          description: "",
          section: "News",},{id: "news-our-team-won-all-three-tracks-in-the-snp-category-at-the-international-planning-competition-2026",
          title: 'Our team won all three tracks in the SNP category at the International...',
          description: "",
          section: "News",},{id: "news-we-have-five-papers-accepted-at-aaai-2027",
          title: 'We have five papers accepted at AAAI 2027.',
          description: "",
          section: "News",},{id: "news-we-have-a-paper-accepted-at-aamas-2027",
          title: 'We have a paper accepted at AAMAS 2027.',
          description: "",
          section: "News",},{id: "tools-count-downward",
          title: 'Count Downward',
          description: "Numeric planning with abstraction heuristics, participant of the International Planning Competition 2026.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/count-downward/";
            },},{id: "tools-decoupling-transformer-sat",
          title: 'Decoupling Transformer SAT',
          description: "SAT-based planning with axioms, built on the Decoupling Transformer.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/decoupling-transformer-sat/";
            },},{id: "tools-decoupling-transformer",
          title: 'Decoupling Transformer',
          description: "A task transformation that brings decoupled search to off-the-shelf classical planners.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/decoupling-transformer/";
            },},{id: "tools-planalyst",
          title: 'Planalyst',
          description: "Counting and reasoning about the plans of a classical planning problem.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/planalyst/";
            },},{id: "tools-plancopilot",
          title: 'PlanCopilot',
          description: "A natural-language chat interface for exploring plan spaces with PlanPilot, based on the BSc project of Paul Horn.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/plancopilot/";
            },},{id: "tools-planforge",
          title: 'PlanForge',
          description: "A numeric planner written in Rust that natively supports numeric variables.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/planforge/";
            },},{id: "tools-planpilot",
          title: 'PlanPilot',
          description: "Interactive exploration of the plan space of classical planning problems.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/planpilot/";
            },},{id: "tools-planviz",
          title: 'PlanViz',
          description: "Web-based visualization of causal graphs, landmark graphs, and domain transition graphs of PDDL tasks.",
          section: "Tools",handler: () => {
              window.location.href = "/tools/planviz/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%61%6E%69%65%6C.%67%6E%61%64@%75%6E%69-%68%65%69%64%65%6C%62%65%72%67.%64%65", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/dgnad", "_blank");
        },
      },{
        id: 'social-gitlab',
        title: 'GitLab',
        section: 'Socials',
        handler: () => {
          window.open("https://gitlab.com/dgnad", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0001-7434-2669", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=zM2a_BoAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
