// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-sc26",
          title: "SC26",
          description: "Audience instructions for the OpenCode exercises in SC26 Tutorial Section 6",
          section: "Navigation",
          handler: () => {
            window.location.href = "/sc26/";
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
            },},{id: "news-received-an-mlsys-2023-travel-grant-to-present-our-work-see-you-in-miami",
          title: '🎫 Received an MLSys 2023 Travel Grant to present our work — see...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-with-outstanding-student-paper-award",
          title: '📄 One paper accepted with Outstanding Student Paper Award !🏆',
          description: "",
          section: "News",},{id: "news-uconn-s-connecticut-advanced-computing-center-highlighted-our-research-on-an-openmp-fortran-c-translation-dataset-and-the-paper-s-outstanding-student-paper-award-at-hpec-2023",
          title: '📰 UConn’s Connecticut Advanced Computing Center highlighted our research on an OpenMP Fortran–C++...',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-lawrence-livermore-national-laboratory-recognized-our-hpec-2023-outstanding-student-paper-on-building-a-dataset-for-openmp-fortran-c-code-translation-using-llms",
          title: '📰 Lawrence Livermore National Laboratory recognized our HPEC 2023 Outstanding Student Paper on...',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-one-paper-accepted",
          title: '📄 One paper accepted!✅',
          description: "",
          section: "News",},{id: "news-one-paper-accepted",
          title: '📄 One paper accepted!✅',
          description: "",
          section: "News",},{id: "news-intel-labs-highlighted-coderosetta-our-collaborative-work-on-code-translation-for-parallel-programming-in-its-neurips-2024-research-overview",
          title: '📰 Intel Labs highlighted CodeRosetta, our collaborative work on code translation for parallel...',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-one-main-conference-paper-accepted",
          title: '📄 One Main Conference paper accepted!✅',
          description: "",
          section: "News",},{id: "news-one-paper-accepted",
          title: '📄 One paper accepted!✅',
          description: "",
          section: "News",},{id: "news-co-pi-ldrd-2025-0487-energy-efficient-foundation-model-for-power-grid-resilience-analysis-ai-science",
          title: '🎉 co-PI, LDRD 2025-0487 : “Energy-Efficient Foundation Model for Power Grid Resilience Analysis”...',
          description: "",
          section: "News",},{id: "news-co-pi-ldrd-2025-0492-nepho-automating-data-searching-for-atmospheric-data-users-using-large-language-models-ai-science",
          title: '🎉 co-PI, LDRD 2025-0492 : “Nepho: Automating Data Searching for Atmospheric Data Users...',
          description: "",
          section: "News",},{id: "news-attended-tpc25-and-gave-a-talk-on-agent-based-hpc-code-translation-great-to-be-back-in-san-jose-after-a-year",
          title: '🌍🎤 Attended TPC25 and gave a talk on agent-based HPC code translation. Great...',
          description: "",
          section: "News",},{id: "news-one-workshop-paper-accepted",
          title: '📄 One workshop paper accepted!✅',
          description: "",
          section: "News",},{id: "news-technion-highlighted-the-hpec-outstanding-student-paper-award-received-by-unipar-our-collaborative-work-on-llm-based-parallel-code-translation",
          title: '📰 Technion highlighted the HPEC Outstanding Student Paper Award received by UniPar, our...',
          description: "",
          section: "News",},{id: "news-two-sc-workshop-papers-accepted-see-you-in-st-louis-paper-1-paper-2",
          title: '📄 Two SC workshop papers accepted!✅ See you in St. Louis 🌆! Paper...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-with-outstanding-student-paper-award",
          title: '📄 One paper accepted with Outstanding Student Paper Award !🏆',
          description: "",
          section: "News",},{id: "news-one-workshop-paper-accepted-see-you-in-san-diego",
          title: '📄 One workshop paper accepted!✅ See you in San Diego 🌆!',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-our-collaborative-work-on-ai-assistants-for-petsc-was-covered-by-aiwire-and-argonne-national-laboratory",
          title: '📰 Our collaborative work on AI assistants for PETSc was covered by AIwire...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-iwapt-workshop-see-you-at-ipdps-2026-in-new-orleans",
          title: '📄 One paper accepted (iWAPT workshop)!✅ See you at IPDPS 2026 in New...',
          description: "",
          section: "News",},{id: "news-took-on-the-role-of-organizing-the-tpc-virtual-seminar-series-bringing-together-speakers-from-ai-hpc-and-ai-for-science-looking-forward-to-building-a-vibrant-research-community",
          title: '🌍🎤 Took on the role of organizing the TPC virtual seminar series, bringing...',
          description: "",
          section: "News",},{id: "news-two-main-conference-papers-accepted-paper-1-paper-2",
          title: '📄 Two Main Conference papers accepted!✅ Paper 1, Paper 2',
          description: "",
          section: "News",},{id: "news-argonne-national-laboratory-highlighted-our-team-s-petscagent-bench-research-and-its-award-at-the-agentbeats-competition",
          title: '📰 Argonne National Laboratory highlighted our team’s PETScAgent-Bench research and its award at...',
          description: "",
          section: "News",},{id: "news-petscagent-bench-took-third-place-in-the-coding-agent-track-of-agentbeats-phase-1-out-of-1-300-registered-groups-the-only-national-laboratory-led-benchmark-to-receive-an-award-read-the-argonne-news-story",
          title: '🏆 PETScAgent-Bench took third place in the Coding Agent track of AgentBeats Phase...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-see-you-in-minneapolis",
          title: '📄 One paper accepted!✅ — see you in Minneapolis 🌆!',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-new-preprint",
          title: '📄 New preprint!',
          description: "",
          section: "News",},{id: "news-one-talk-accepted-see-you-in-san-jose",
          title: '🎤 One talk accepted!✅ — see you in San Jose 🌉!',
          description: "",
          section: "News",},{id: "news-two-of-our-genesis-mission-phase-i-proposals-accepted-grateful-to-the-lead-pis-and-the-whole-team-explore-the-genesis-mission-awards-dashboard-for-a-look-at-the-full-landscape",
          title: '🎉 Two of our Genesis Mission Phase I proposals accepted!✅ — grateful to...',
          description: "",
          section: "News",},{id: "news-our-work-lars-llm-assisted-radar-scenes-was-presented-at-erad-2026-in-belgrade",
          title: '🌍🎤 Our work “LARS: LLM-assisted Radar Scenes” was presented at ERAD 2026 in...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-emnlp-findings",
          title: '📄 One paper accepted (EMNLP Findings)!✅',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-at-sc-workshop-ai4s",
          title: '📄 One paper accepted at SC workshop: AI4S!✅',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-at-sc-workshop-agenticai4hpc",
          title: '📄 One paper accepted at SC workshop: AgenticAI4HPC!✅',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-at-neurips-2026-main-conference-see-you-in-atlanta",
          title: '📄 One paper accepted at NeurIPS 2026 main conference!✅ See you in Atlanta...',
          description: "",
          section: "News",},{id: "news-our-genesis-mission-phase-ii-project-ai4hpc-an-iterative-framework-for-ai-assisted-scientific-software-development-and-optimization-has-been-selected-for-award-honored-to-be-part-of-it-and-many-thanks-to-the-lead-pi-and-the-whole-team",
          title: '🎉 Our Genesis Mission Phase II project “AI4HPC: An Iterative Framework for AI-Assisted...',
          description: "",
          section: "News",},{id: "news-received-an-impact-argonne-award-in-the-category-of-innovation-for-creating-petscagent-bench-grateful-to-the-whole-petsc-team",
          title: '🏆 Received an Impact Argonne Award in the category of Innovation for creating...',
          description: "",
          section: "News",},{id: "news-our-paper-fabrica-agentic-cuda-to-csl-translation-and-optimization-for-wafer-scale-systems-received-a-distinguished-paper-recognition-at-agenticai4hpc-26-sc-2026-chicago",
          title: '🏆 Our paper “Fabrica: Agentic CUDA-to-CSL Translation and Optimization for Wafer-Scale Systems” received...',
          description: "",
          section: "News",},{id: "news-invited-to-serve-on-the-program-committee-for-the-acm-international-conference-on-supercomputing-ics-2027",
          title: '🌍🤝 Invited to serve on the Program Committee for the ACM International Conference...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%65%63%68%65%6E@%61%6E%6C.%67%6F%76", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/thelechen", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/thelechen", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-7188-6756", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Le-Chen-50/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=D7bxqR4AAAAJ", "_blank");
        },
      },{
        id: 'social-semanticscholar',
        title: 'Semantic Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://www.semanticscholar.org/author/2180538661", "_blank");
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
