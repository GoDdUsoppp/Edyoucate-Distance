const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

const PROGRAMMES = [
  {
    slug: "online-mba",
    shortName: "Online MBA",
    level: "PG",
    levelLabel: "Postgraduate (PG)",
    levelUrl: "/pg-programmes/",
    serviceId: "online_mba_counselling",
    title: "Online & Distance MBA in Surat | Admission Guidance | edYOUcate",
    description:
      "Compare Online MBA and ODL MBA admission options in Surat with independent counselling from edYOUcate. Check eligibility frameworks, duration, UGC-DEB verification and official fee/refund sources.",
    h1: "Online & Distance MBA Admission Guidance in Surat",
    overview:
      "An Online MBA or Open & Distance Learning (ODL) MBA is a postgraduate management degree suited to graduates and working professionals who want to build management, finance, marketing, HR, operations, or analytics skills without leaving their job. edYOUcate helps learners in Surat and Kamrej compare university options, specialisations, and total programme costs before applying.",
    duration:
      "Typically 2 years (4 semesters); maximum completion span is governed by the admitting university and applicable UGC (ODL Programmes and Online Programmes) Regulations, 2020.",
    eligibility:
      "Bachelor's degree (minimum 3 years) from a university recognised under UGC norms. Minimum aggregate percentage and any category/work-experience criteria vary by admitting university — confirm exact eligibility in the university's official prospectus.",
    modes:
      "Offered in Online mode (digital LMS classes and online proctored or CBT exams) or Open & Distance Learning (ODL — self-learning materials and examination-centre term-end exams), depending on the university's UGC-DEB entitlement for that academic session.",
    assessments:
      "Typically combines continuous internal assessments (assignments, quizzes, or project work) with end-semester examinations administered either online or at designated examination centres per the admitting university's rules.",
    sampleUniversities: [
      "Manipal University, Jaipur",
      "Jain University",
      "Lovely Professional University",
      "Amity University",
      "Chandigarh University",
      "IGNOU"
    ],
    blogLinks: [
      {
        title: "Online MBA Admission: Eligibility, Fees and University Selection",
        url: "https://blog.edyoucate.in/online-mba-admission-guide.html"
      },
      {
        title: "How to Compare the Total Cost of Online Degree Courses",
        url: "https://blog.edyoucate.in/compare-online-degree-total-cost.html"
      },
      {
        title: "How to Verify UGC-DEB Recognition Before Admission",
        url: "https://blog.edyoucate.in/verify-ugc-deb-recognition-online-degree.html"
      }
    ],
    faqs: [
      {
        q: "How can I check if an Online or ODL MBA is recognised?",
        a: "Verify the university name, exact MBA programme title, approved mode (Online or ODL), and valid academic session directly on the official UGC-DEB portal (https://deb.ugc.ac.in/) before paying fees."
      },
      {
        q: "Are entrance tests like CAT required for Online MBA?",
        a: "Entrance-test requirements vary by university. Many universities admit learners based on graduation eligibility, while specific institutions or executive tracks may specify additional criteria in their official prospectus."
      },
      {
        q: "Does edYOUcate award the MBA degree?",
        a: "No. edYOUcate is an independent education consultancy in Surat and Kamrej. Admission, examinations, and degree conferral are handled solely by the admitting university."
      }
    ],
    related: ["online-mca", "online-mcom", "online-bba"]
  },
  {
    slug: "online-mca",
    shortName: "Online MCA",
    level: "PG",
    levelLabel: "Postgraduate (PG)",
    levelUrl: "/pg-programmes/",
    serviceId: "online_mca_counselling",
    title: "Online & Distance MCA in Surat | Admission Guidance | edYOUcate",
    description:
      "Explore Online MCA and distance computer applications degrees in Surat with edYOUcate. Review general eligibility, bridge-course possibilities, duration and UGC-DEB verification sources.",
    h1: "Online & Distance MCA Admission Guidance in Surat",
    overview:
      "An Online or ODL MCA (Master of Computer Applications) is designed for graduates and working technology learners seeking structured postgraduate study in software development, databases, cloud computing, cybersecurity, or data analytics.",
    duration:
      "Typically 2 years (4 semesters) under current regulatory norms; confirm total and maximum allowed duration in the admitting university's prospectus.",
    eligibility:
      "Typically requires a recognised BCA, B.Sc (Computer Science / IT), B.E./B.Tech, or a Bachelor's degree with Mathematics at 10+2 or graduation level. Some universities admit non-computing graduates subject to completing a university-prescribed bridge course — always verify with the admitting university.",
    modes:
      "Delivered in Online mode (digital LMS, virtual coding labs, and remote/CBT exams) or ODL mode where specifically recognised by UGC-DEB for the current academic session.",
    assessments:
      "Combines continuous internal evaluation, practical/lab or project submissions, and end-semester examinations governed by the admitting university.",
    sampleUniversities: [
      "Manipal University, Jaipur",
      "Jain University",
      "Lovely Professional University",
      "Amity University",
      "IGNOU"
    ],
    blogLinks: [
      {
        title: "Online Degree Courses in Surat: How to Choose",
        url: "https://blog.edyoucate.in/online-degree-courses-in-surat.html"
      },
      {
        title: "How to Verify UGC-DEB Recognition Before Admission",
        url: "https://blog.edyoucate.in/verify-ugc-deb-recognition-online-degree.html"
      }
    ],
    faqs: [
      {
        q: "Can graduates without Mathematics or BCA apply for Online MCA?",
        a: "Eligibility depends on the admitting university's rules. Several universities allow non-CS or non-Mathematics graduates to enrol if they complete a bridge course specified by the university."
      },
      {
        q: "How are practicals conducted in Online MCA?",
        a: "Universities conduct practical and project evaluations through their online LMS, virtual lab environments, or designated assessment centres according to their academic regulations."
      }
    ],
    related: ["online-bca", "online-mba", "online-mcom"]
  },
  {
    slug: "online-bba",
    shortName: "Online BBA",
    level: "UG",
    levelLabel: "Undergraduate (UG)",
    levelUrl: "/ug-programmes/",
    serviceId: "online_bba_counselling",
    title: "Online & Distance BBA in Surat | Admission Guidance | edYOUcate",
    description:
      "Explore Online BBA and ODL BBA undergraduate degree options in Surat with independent counselling from edYOUcate. Verify UGC-DEB status, eligibility and official fee sources.",
    h1: "Online & Distance BBA Admission Guidance in Surat",
    overview:
      "An Online or ODL BBA (Bachelor of Business Administration) builds foundational knowledge in business management, accounting, marketing, human resources, and operations — suitable for 12th-pass learners and working youth in Surat and Kamrej.",
    duration:
      "Typically 3 years (6 semesters); check whether the admitting university follows NEP-aligned 3-year or 4-year Honours credit options.",
    eligibility:
      "10+2 (or equivalent qualification from a recognised board) as defined by the admitting university. Minimum mark requirements vary by institution.",
    modes:
      "Available in Online mode or ODL mode depending on the university's current-session UGC-DEB recognition.",
    assessments:
      "Semester-wise internal assignments combined with term-end online proctored or centre-based written examinations per university policy.",
    sampleUniversities: [
      "Manipal University, Jaipur",
      "Jain University",
      "Amity University",
      "Chandigarh University",
      "Lovely Professional University"
    ],
    blogLinks: [
      {
        title: "Online BBA vs Online BCom: Which Degree Fits Your Career Goals?",
        url: "https://blog.edyoucate.in/online-bba-vs-online-bcom-guide.html"
      },
      {
        title: "Can You Complete Graduation While Working in Surat?",
        url: "https://blog.edyoucate.in/graduation-while-working-surat.html"
      }
    ],
    faqs: [
      {
        q: "Can students from recognised open schooling boards apply for Online BBA?",
        a: "Students who have passed 10+2 from a recognised board (such as GSEB, CBSE, ICSE, or NIOS) are generally eligible to apply, subject to the admitting university's specific eligibility rules."
      },
      {
        q: "Is an Online BBA accepted for postgraduate study like MBA?",
        a: "Under UGC (ODL Programmes and Online Programmes) Regulations, 2020, degrees awarded by recognised universities in conformity with UGC norms are treated as equivalent to conventional degrees, subject to admitting institution rules."
      }
    ],
    related: ["online-bcom", "online-bca", "online-mba"]
  },
  {
    slug: "online-bca",
    shortName: "Online BCA",
    level: "UG",
    levelLabel: "Undergraduate (UG)",
    levelUrl: "/ug-programmes/",
    serviceId: "online_bca_counselling",
    title: "Online & Distance BCA in Surat | Admission Guidance | edYOUcate",
    description:
      "Compare Online BCA and ODL BCA courses in Surat with edYOUcate. Review stream eligibility, duration, exam format and UGC-DEB portal verification.",
    h1: "Online & Distance BCA Admission Guidance in Surat",
    overview:
      "An Online or ODL BCA (Bachelor of Computer Applications) introduces programming, database management, web development, networking, and software fundamentals for students and working professionals seeking an IT-focused undergraduate degree.",
    duration:
      "Typically 3 years (6 semesters), subject to the admitting university's academic regulations.",
    eligibility:
      "10+2 (or equivalent) from a recognised board. Some universities mandate Mathematics or Computer Applications at 10+2 level, while others accept any stream — check each university's official prospectus.",
    modes:
      "Delivered in Online mode or ODL mode where recognised by UGC-DEB for the current academic session.",
    assessments:
      "Continuous internal assignments, practical/project submissions, and semester-end examinations administered by the university.",
    sampleUniversities: [
      "Manipal University, Jaipur",
      "Lovely Professional University",
      "Amity University",
      "Chandigarh University",
      "IGNOU"
    ],
    blogLinks: [
      {
        title: "Online Degree Courses in Surat: How to Choose",
        url: "https://blog.edyoucate.in/online-degree-courses-in-surat.html"
      },
      {
        title: "How Much Time Do You Need for an Online Degree?",
        url: "https://blog.edyoucate.in/online-degree-study-time.html"
      }
    ],
    faqs: [
      {
        q: "Can Commerce or Arts 12th-pass students take Online BCA?",
        a: "Several universities admit 10+2 students from any stream, while a few require Mathematics at 10+2. Confirm stream eligibility on the admitting university's official admission notice before applying."
      },
      {
        q: "Can I pursue MCA after an Online BCA?",
        a: "Yes, provided the BCA is awarded by a university holding valid UGC-DEB recognition for that programme, mode, and academic session, and you satisfy the PG institution's admission criteria."
      }
    ],
    related: ["online-mca", "online-bba", "online-bcom"]
  },
  {
    slug: "online-bcom",
    shortName: "Online B.Com",
    level: "UG",
    levelLabel: "Undergraduate (UG)",
    levelUrl: "/ug-programmes/",
    serviceId: "online_bcom_counselling",
    title: "Online & Distance B.Com in Surat | Admission Guidance | edYOUcate",
    description:
      "Compare Online B.Com and distance B.Com degrees in Surat with edYOUcate. Check eligibility, duration, study modes, total-cost comparison and UGC-DEB verification.",
    h1: "Online & Distance B.Com Admission Guidance in Surat",
    overview:
      "Online and ODL B.Com (Bachelor of Commerce) programmes cover financial accounting, corporate law, taxation, auditing, economics, and business finance — practical for learners pursuing CA/CS/CMA, working in accounts/commerce, or managing family enterprises in Surat.",
    duration:
      "Typically 3 years (6 semesters); confirm NEP structure and maximum duration in the admitting university prospectus.",
    eligibility:
      "10+2 (or equivalent) from a recognised board. Specific stream or percentage requirements depend on the admitting university.",
    modes:
      "Offered in Online mode and ODL mode across recognised central, state, and private universities.",
    assessments:
      "Internal assignments/assessments plus term-end examinations conducted online or at examination centres depending on the approved study mode.",
    sampleUniversities: [
      "Manipal University, Jaipur",
      "Jain University",
      "Amity University",
      "IGNOU",
      "Kurukshetra University"
    ],
    blogLinks: [
      {
        title: "Online BBA vs Online BCom: Which Degree Fits Your Career Goals?",
        url: "https://blog.edyoucate.in/online-bba-vs-online-bcom-guide.html"
      },
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      }
    ],
    faqs: [
      {
        q: "Can I pursue Online or ODL B.Com alongside CA, CS, or full-time work?",
        a: "Yes. Both Online and ODL B.Com programmes do not require daily campus attendance, though you should check semester examination schedules and UGC dual-degree rules if pursuing another academic programme simultaneously."
      },
      {
        q: "How should I compare total costs for Online B.Com?",
        a: "Review semester tuition, one-time registration charges, examination fees, and official refund schedules directly in the admitting university's fee circular."
      }
    ],
    related: ["online-mcom", "online-bba", "online-ba"]
  },
  {
    slug: "online-ba",
    shortName: "Online BA",
    level: "UG",
    levelLabel: "Undergraduate (UG)",
    levelUrl: "/ug-programmes/",
    serviceId: "online_ba_counselling",
    title: "Online & Distance BA in Surat | Admission Guidance | edYOUcate",
    description:
      "Explore Online BA and ODL BA undergraduate programmes in Surat with edYOUcate. Check subject combinations, eligibility, duration and UGC-DEB recognition.",
    h1: "Online & Distance BA Admission Guidance in Surat",
    overview:
      "Online and ODL BA (Bachelor of Arts) degrees provide flexible undergraduate study across humanities and social sciences such as English, Economics, Political Science, History, Sociology, Psychology, and Public Administration.",
    duration:
      "Typically 3 years (6 semesters), subject to the admitting university's academic regulations.",
    eligibility:
      "10+2 (or equivalent) from a recognised board; subject-specific prerequisites vary by university.",
    modes:
      "Offered in Online mode or ODL mode depending on the university's UGC-DEB approval for the relevant academic session.",
    assessments:
      "Term-end examinations combined with continuous internal assignments defined by the admitting university.",
    sampleUniversities: [
      "IGNOU",
      "Lovely Professional University",
      "Amity University",
      "Kurukshetra University"
    ],
    blogLinks: [
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      },
      {
        title: "How to Verify UGC-DEB Recognition Before Admission",
        url: "https://blog.edyoucate.in/verify-ugc-deb-recognition-online-degree.html"
      }
    ],
    faqs: [
      {
        q: "Is an Online or ODL BA accepted for competitive exams like UPSC or GPSC?",
        a: "Degrees awarded by UGC-DEB recognised universities under UGC regulations are generally accepted as equivalent qualifications, subject to the specific recruiting authority's official notification."
      }
    ],
    related: ["online-ma", "online-bcom", "online-bba"]
  },
  {
    slug: "online-ma",
    shortName: "Online MA",
    level: "PG",
    levelLabel: "Postgraduate (PG)",
    levelUrl: "/pg-programmes/",
    serviceId: "online_ma_counselling",
    title: "Online & Distance MA in Surat | Admission Guidance | edYOUcate",
    description:
      "Explore Online MA and ODL MA postgraduate programmes in Surat with edYOUcate. Check subject options, eligibility, duration and UGC-DEB recognition checks.",
    h1: "Online & Distance MA Admission Guidance in Surat",
    overview:
      "Online and ODL MA (Master of Arts) programmes allow graduates to pursue postgraduate specialisation in disciplines such as English, Economics, Political Science, Sociology, Psychology, History, or Public Administration alongside work or competitive exam preparation.",
    duration:
      "Typically 2 years (4 semesters) under standard UGC postgraduate norms.",
    eligibility:
      "Bachelor's degree from a university recognised under UGC norms; specific subject specialisations may require a related undergraduate background or minimum marks per university rules.",
    modes:
      "Offered in Online and ODL modes by eligible universities; always confirm the exact MA subject and mode on deb.ugc.ac.in.",
    assessments:
      "Continuous internal assignments and term-end examinations (online proctored or centre-based depending on mode).",
    sampleUniversities: [
      "IGNOU",
      "Lovely Professional University",
      "Chandigarh University",
      "Amity University"
    ],
    blogLinks: [
      {
        title: "How to Verify UGC-DEB Recognition Before Admission",
        url: "https://blog.edyoucate.in/verify-ugc-deb-recognition-online-degree.html"
      },
      {
        title: "What to Ask a Distance Education Consultant Before Enrolling",
        url: "https://blog.edyoucate.in/distance-education-consultant-checklist.html"
      }
    ],
    faqs: [
      {
        q: "Can a Commerce or Science graduate pursue an Online MA?",
        a: "Many universities permit graduates from any recognised stream to apply for MA subjects such as English, History, Political Science, or Public Administration, subject to the admitting university's eligibility rules."
      }
    ],
    related: ["online-ba", "online-mcom", "online-mba"]
  },
  {
    slug: "online-mcom",
    shortName: "Online M.Com",
    level: "PG",
    levelLabel: "Postgraduate (PG)",
    levelUrl: "/pg-programmes/",
    serviceId: "online_mcom_counselling",
    title: "Online & Distance M.Com in Surat | Admission Guidance | edYOUcate",
    description:
      "Compare Online M.Com and ODL M.Com postgraduate commerce degrees in Surat with edYOUcate. Check eligibility, duration, study modes and UGC-DEB verification.",
    h1: "Online & Distance M.Com Admission Guidance in Surat",
    overview:
      "Online and ODL M.Com (Master of Commerce) programmes focus on advanced corporate accounting, financial management, taxation, business research, and banking — well suited to commerce graduates, accounting professionals, and educators.",
    duration:
      "Typically 2 years (4 semesters), subject to admitting university regulations.",
    eligibility:
      "Bachelor's degree in Commerce, Management, or an accepted equivalent discipline from a UGC-recognised university (confirm stream rules in the university prospectus).",
    modes:
      "Offered in Online mode and ODL mode across recognised Indian universities.",
    assessments:
      "Internal assignments/assessments plus term-end semester examinations conducted under university guidelines.",
    sampleUniversities: [
      "Manipal University, Jaipur",
      "Jain University",
      "Lovely Professional University",
      "IGNOU"
    ],
    blogLinks: [
      {
        title: "How to Compare the Total Cost of Online Degree Courses",
        url: "https://blog.edyoucate.in/compare-online-degree-total-cost.html"
      },
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      }
    ],
    faqs: [
      {
        q: "How is Online M.Com different from Online MBA?",
        a: "M.Com concentrates on accounting, taxation, finance, and commerce theory, whereas MBA covers broader management functions including strategy, marketing, HR, operations, and finance."
      }
    ],
    related: ["online-bcom", "online-mba", "online-ma"]
  }
];

function headCommon({ title, description, canonical, jsonLd }) {
  return `<!doctype html>
<html lang="en-IN">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${canonical}" />

  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="edYOUcate" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="https://online.edyoucate.in/og/online-distance-education-in-surat.jpg" />
  <meta property="og:image:secure_url" content="https://online.edyoucate.in/og/online-distance-education-in-surat.jpg" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Online and Distance Degree Courses and University Admission Guidance in Surat by edYOUcate" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="https://online.edyoucate.in/og/online-distance-education-in-surat.jpg" />
  <meta name="twitter:image:alt" content="Online and Distance Degree Courses and University Admission Guidance in Surat by edYOUcate" />

  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    (function () {
      var stored = null;
      try { stored = JSON.parse(localStorage.getItem("edyoucate_consent_v1") || "null"); } catch (e) {}
      var analyticsGranted = stored && stored.analytics === true ? "granted" : "denied";
      var marketingGranted = stored && stored.marketing === true ? "granted" : "denied";
      gtag("consent", "default", {
        ad_storage: marketingGranted,
        ad_user_data: marketingGranted,
        ad_personalization: marketingGranted,
        analytics_storage: analyticsGranted,
        functionality_storage: "granted",
        personalization_storage: "granted",
        security_storage: "granted",
        wait_for_update: 500
      });
    })();
  </script>

  <script>(function (w, d, s, l, i) {
      w[l] = w[l] || []; w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != "dataLayer" ? "&l=" + l : "";
      j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl; f.parentNode.insertBefore(j, f);
    })(window, document, "script", "dataLayer", "GTM-5XBBPXMT");</script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preload" as="style"
    href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
    onload="this.onload=null;this.rel='stylesheet';" />
  <noscript>
    <link rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" />
  </noscript>
  <link rel="stylesheet" href="/css/style.css?v=20261230c" />
  <link rel="preload" href="/css/tabler-icons.min.css" as="style" onload="this.onload=null;this.rel='stylesheet';" />
  <noscript><link rel="stylesheet" href="/css/tabler-icons.min.css" /></noscript>

  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>`;
}

function navbarCommon() {
  return `  <a href="#main-content"
    class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#171731] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-xl focus:font-bold focus:shadow-xl">
    Skip to main content
  </a>
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5XBBPXMT" height="0" width="0"
      style="display: none; visibility: hidden" title="Google Tag Manager"></iframe></noscript>

  <header>
    <nav class="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm px-4 sm:px-6 h-20 flex items-center transition-transform duration-300"
      id="main-nav" aria-label="Primary Navigation">
      <div class="max-w-7xl mx-auto flex justify-between items-center w-full">
        <a href="/" class="shrink-0 flex items-center">
          <img src="/images/logo-resize.webp" alt="edYOUcate Online &amp; Distance Education" width="240" height="60" decoding="async"
            class="h-14 sm:h-16 w-auto object-contain" />
        </a>
        <div class="hidden lg:flex menu-gradient-span font-bold text-[14px] xl:text-[15px] gap-5">
          <a href="/">Home</a>
          <a href="/ug-programmes/">UG Programmes</a>
          <a href="/pg-programmes/">PG Programmes</a>
          <a href="/#online-vs-odl">Online vs ODL</a>
          <a href="/#universities">Verification</a>
          <a href="/#process">Process</a>
          <a href="/#contact">Contact</a>
        </div>
        <div class="hidden lg:flex items-center gap-4">
          <a href="/#faq-form"
            class="bg-brand-red text-white px-5 py-2.5 rounded-full font-bold hover:bg-brand-redHover transition-colors flex items-center gap-2 text-sm shadow-md">
            Find Programme <span aria-hidden="true">↗</span>
          </a>
        </div>
        <button id="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false"
          aria-controls="mobile-menu"
          class="lg:hidden w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-[#171731] shadow-sm border border-gray-200">
          <i class="ti ti-menu text-xl" aria-hidden="true"></i>
        </button>
      </div>
      <div id="mobile-menu" aria-hidden="true"
        class="absolute top-20 left-0 w-full lg:hidden overflow-hidden bg-white border-t border-gray-200 shadow-xl"
        style="max-height: 0; opacity: 0; pointer-events: none; transition: all 0.3s ease;">
        <div class="px-6 py-6 flex flex-col gap-3.5 text-[15px] font-bold text-[#171731]">
          <a href="/" class="hover:text-[#E50000]">Home</a>
          <a href="/ug-programmes/" class="hover:text-[#E50000]">UG Programmes</a>
          <a href="/pg-programmes/" class="hover:text-[#E50000]">PG Programmes</a>
          <a href="/online-mba/" class="hover:text-[#E50000]">Online MBA</a>
          <a href="/online-mca/" class="hover:text-[#E50000]">Online MCA</a>
          <a href="/online-bba/" class="hover:text-[#E50000]">Online BBA</a>
          <a href="/online-bca/" class="hover:text-[#E50000]">Online BCA</a>
          <a href="/online-bcom/" class="hover:text-[#E50000]">Online B.Com</a>
          <a href="/#faq-form"
            class="mt-2 text-center w-full bg-[#E50000] text-white py-3 rounded-xl font-semibold">
            Find the Right Programme →
          </a>
        </div>
      </div>
    </nav>
  </header>
  <div class="pt-20"></div>`;
}

function footerCommon() {
  return `  <footer id="contact" class="bg-brand-dark pt-14 pb-8 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
        <div>
          <h2 class="text-2xl font-extrabold font-poppins mb-3">edYOUcate</h2>
          <p class="text-white/75 text-sm leading-relaxed">
            Independent online and distance education consultancy in Surat and Kamrej — not a degree-awarding university.
          </p>
        </div>
        <div>
          <h2 class="font-bold text-sm uppercase tracking-wider mb-3">UG Programmes</h2>
          <ul class="space-y-2 text-sm text-white/75">
            <li><a href="/ug-programmes/" class="hover:text-white">All UG Programmes</a></li>
            <li><a href="/online-bba/" class="hover:text-white">Online BBA</a></li>
            <li><a href="/online-bca/" class="hover:text-white">Online BCA</a></li>
            <li><a href="/online-bcom/" class="hover:text-white">Online B.Com</a></li>
            <li><a href="/online-ba/" class="hover:text-white">Online BA</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-bold text-sm uppercase tracking-wider mb-3">PG Programmes</h2>
          <ul class="space-y-2 text-sm text-white/75">
            <li><a href="/pg-programmes/" class="hover:text-white">All PG Programmes</a></li>
            <li><a href="/online-mba/" class="hover:text-white">Online MBA</a></li>
            <li><a href="/online-mca/" class="hover:text-white">Online MCA</a></li>
            <li><a href="/online-ma/" class="hover:text-white">Online MA</a></li>
            <li><a href="/online-mcom/" class="hover:text-white">Online M.Com</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-bold text-sm uppercase tracking-wider mb-3">Offices in Surat</h2>
          <p class="text-xs text-white/75 leading-relaxed mb-2">
            <strong>Head Office:</strong> C-1 Purnima Society, Ghod Dod Road, Surat - 395007 ·
            <a href="tel:08866230077" class="text-[#4ade80] underline">08866230077</a>
          </p>
          <p class="text-xs text-white/75 leading-relaxed mb-2">
            <strong>Kamrej Branch:</strong> 441, 4th Floor Kashi Plaza, Kamrej, Surat - 394180 ·
            <a href="tel:08866230088" class="text-[#4ade80] underline">08866230088</a>
          </p>
          <p class="text-xs text-white/75">
            Email: <a href="mailto:info@edyoucate.in" class="text-[#93c5fd] underline">info@edyoucate.in</a>
          </p>
        </div>
      </div>

      <div class="mt-8 pt-6 border-t border-white/15">
        <h2 class="text-white font-bold text-sm uppercase tracking-wider mb-3">Our Websites</h2>
        <ul class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <li>
            <a href="https://www.edyoucate.in/" target="_blank" rel="noopener noreferrer"
              class="block rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-3 text-white font-semibold transition-colors">
              NIOS Open Schooling <span class="block text-xs text-white/70 font-normal mt-0.5">www.edyoucate.in</span>
            </a>
          </li>
          <li>
            <a href="https://online.edyoucate.in/"
              class="block rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-3 text-white font-semibold transition-colors">
              Online &amp; Distance Education <span class="block text-xs text-white/70 font-normal mt-0.5">online.edyoucate.in</span>
            </a>
          </li>
          <li>
            <a href="https://blog.edyoucate.in/" target="_blank" rel="noopener noreferrer"
              class="block rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-3 text-white font-semibold transition-colors">
              Education &amp; Career Guidance Blog <span class="block text-xs text-white/70 font-normal mt-0.5">blog.edyoucate.in</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="mt-6 pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/75">
        <p>© 2026 edYOUcate. Independent Education Consultancy (not a degree-awarding university).</p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <a href="/privacy-policy/" class="underline hover:text-white">Privacy Policy</a>
          <button type="button" data-open-consent class="underline hover:text-white cursor-pointer">Cookie Preferences</button>
          <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="underline hover:text-white">UGC-DEB Portal</a>
        </div>
      </div>
    </div>
  </footer>
  <script src="/js/consent.js" defer></script>
  <script src="/js/tracking.js" defer></script>
  <script src="/js/navbar.js" defer></script>
  <script src="/js/ui.js" defer></script>
</body>
</html>`;
}

function buildProgrammePage(p) {
  const canonical = `https://online.edyoucate.in/${p.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: p.title,
        isPartOf: { "@id": "https://online.edyoucate.in/#website" },
        about: { "@id": `${canonical}#service` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        inLanguage: "en-IN"
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: `${p.shortName} Admission Counselling in Surat`,
        serviceType: `University admission guidance for ${p.shortName} (${p.levelLabel})`,
        description: p.description,
        url: canonical,
        provider: { "@id": "https://www.edyoucate.in/#organization" },
        areaServed: [
          { "@type": "City", name: "Surat" },
          { "@type": "Place", name: "Kamrej" }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://online.edyoucate.in/" },
          { "@type": "ListItem", position: 2, name: p.levelLabel, item: `https://online.edyoucate.in${p.levelUrl}` },
          { "@type": "ListItem", position: 3, name: p.shortName, item: canonical }
        ]
      }
    ]
  };

  const relatedCards = p.related
    .map((slug) => PROGRAMMES.find((x) => x.slug === slug))
    .filter(Boolean)
    .map(
      (r) => `<a href="/${r.slug}/" class="bg-white border border-gray-200 rounded-2xl p-4 hover:border-brand-red transition-colors flex items-center justify-between">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-brand-red">${r.level}</div>
          <div class="font-bold text-brand-dark text-sm">${r.shortName}</div>
        </div>
        <i class="ti ti-arrow-right text-brand-red" aria-hidden="true"></i>
      </a>`
    )
    .join("\n");

  const uniItems = p.sampleUniversities
    .map(
      (name) => `<div class="bg-[#F4F5F8] border border-gray-200 rounded-2xl p-4">
        <h3 class="font-poppins font-bold text-brand-dark text-sm mb-1">${name}</h3>
        <p class="text-xs text-brand-muted leading-relaxed">Verify current-session ${p.shortName} entitlement, mode (Online/ODL), and fees directly on <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-brand-red underline font-semibold">deb.ugc.ac.in</a> &amp; the university portal.</p>
      </div>`
    )
    .join("\n");

  const blogLinksHtml = p.blogLinks
    .map(
      (b) => `<li>
        <a href="${b.url}" target="_blank" rel="noopener noreferrer" class="text-brand-red font-semibold hover:underline inline-flex items-center gap-1.5 text-sm">
          <span>${b.title}</span>
          <i class="ti ti-external-link text-xs" aria-hidden="true"></i>
        </a>
      </li>`
    )
    .join("\n");

  const faqHtml = p.faqs
    .map(
      (f, idx) => `<div class="faq-item bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <button type="button" aria-expanded="${idx === 0 ? "true" : "false"}" onclick="toggleFaq(this)"
          class="w-full text-left p-4 sm:p-5 flex justify-between items-center gap-3 text-sm font-semibold text-brand-text cursor-pointer">
          <span>${f.q}</span>
          <i class="ti ti-chevron-down faq-chevron text-gray-500 shrink-0 transition-transform" aria-hidden="true"></i>
        </button>
        <div class="faq-answer px-4 sm:px-5 pb-4 text-sm text-brand-muted leading-relaxed ${idx === 0 ? "" : "hidden"}">
          ${f.a}
        </div>
      </div>`
    )
    .join("\n");

  return `${headCommon({ title: p.title, description: p.description, canonical, jsonLd })}

<body class="text-brand-text antialiased bg-brand-light" data-service="${p.serviceId}" data-service-category="programme_page">
${navbarCommon()}

  <main id="main-content">
    <!-- Hero & Breadcrumb -->
    <section class="bg-[#171731] text-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" class="mb-5">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-white/75">
            <li><a href="/" class="hover:text-white underline">Home</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="${p.levelUrl}" class="hover:text-white underline">${p.levelLabel}</a></li>
            <li aria-hidden="true">/</li>
            <li class="text-white font-semibold" aria-current="page">${p.shortName}</li>
          </ol>
        </nav>

        <div class="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold mb-4">
          <span>${p.levelLabel} · Independent Admission Guidance</span>
        </div>

        <h1 class="font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
          ${p.h1}
        </h1>
        <p class="text-white/85 text-base lg:text-lg max-w-3xl leading-relaxed mb-7">
          ${p.overview}
        </p>

        <div class="flex flex-wrap gap-3.5">
          <a href="/#faq-form"
            class="bg-[#E50000] hover:bg-[#C70000] text-white font-bold px-6 py-3.5 rounded-full text-sm inline-flex items-center gap-2 transition-colors">
            <i class="ti ti-search" aria-hidden="true"></i>
            <span>Find the Right Programme</span>
          </a>
          <a href="https://wa.me/918866230077" target="_blank" rel="noopener noreferrer" data-cta-location="${p.slug}_hero_wa"
            class="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-full text-sm inline-flex items-center gap-2 transition-colors">
            <i class="ti ti-brand-whatsapp text-lg text-[#25d366]" aria-hidden="true"></i>
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Programme Facts Grid -->
    <section class="py-14 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">General Eligibility Framework</h2>
          <p class="text-sm text-brand-muted leading-relaxed">${p.eligibility}</p>
        </div>
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Course Duration</h2>
          <p class="text-sm text-brand-muted leading-relaxed">${p.duration}</p>
        </div>
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Available Study Modes (Online &amp; ODL)</h2>
          <p class="text-sm text-brand-muted leading-relaxed">${p.modes}</p>
        </div>
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Examinations &amp; Assessment</h2>
          <p class="text-sm text-brand-muted leading-relaxed">${p.assessments}</p>
        </div>
      </div>
    </section>

    <!-- Awarding Institution, UGC-DEB Verification & Universities -->
    <section class="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-200">
      <div class="max-w-6xl mx-auto">
        <div class="mb-8">
          <h2 class="font-poppins text-2xl sm:text-3xl font-bold text-brand-dark mb-3">
            Awarding Institution &amp; UGC-DEB Verification
          </h2>
          <p class="text-sm text-brand-muted max-w-4xl leading-relaxed mb-4">
            <strong>Important Consultancy Disclosure:</strong> edYOUcate is an independent admission consultancy in Surat and Kamrej — not a degree-awarding university or exclusive university partner. Your degree is awarded exclusively by the admitting university. Before enrolling in any ${p.shortName} programme, verify all four details on the official UGC-DEB portal (<a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-brand-red font-semibold underline">https://deb.ugc.ac.in/</a>):
          </p>
          <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold text-brand-dark mb-6">
            <li class="bg-[#F4F5F8] border border-gray-200 rounded-xl p-3">1. Recognised / Entitled University Name</li>
            <li class="bg-[#F4F5F8] border border-gray-200 rounded-xl p-3">2. Exact ${p.shortName} Programme Title</li>
            <li class="bg-[#F4F5F8] border border-gray-200 rounded-xl p-3">3. Approved Mode (Online vs ODL)</li>
            <li class="bg-[#F4F5F8] border border-gray-200 rounded-xl p-3">4. Valid Academic Session / Intake</li>
          </ul>
          <h3 class="font-poppins text-lg font-bold text-brand-dark mb-3">
            Sample Universities Commonly Compared for ${p.shortName}
          </h3>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${uniItems}
        </div>
      </div>
    </section>

    <!-- Fees, Refund Policy & Official Sources -->
    <section class="py-14 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Fee Information &amp; Official Sources</h2>
          <p class="text-sm text-brand-muted leading-relaxed mb-4">
            Tuition fees, registration fees, and examination charges are set solely by each admitting university and vary by intake session and payment plan. edYOUcate does not publish unverified flat fee estimates; during counselling, we review the admitting university's current official fee circular with you line by line.
          </p>
          <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-xs font-bold uppercase tracking-wider text-brand-red underline inline-flex items-center gap-1">
            Official UGC-DEB Recognition Portal <i class="ti ti-external-link" aria-hidden="true"></i>
          </a>
        </div>

        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Refund Policy &amp; Regulatory Sources</h2>
          <p class="text-sm text-brand-muted leading-relaxed mb-4">
            Admission cancellations and fee refunds are governed by the admitting university's official refund rules and applicable University Grants Commission (UGC) fee-refund policy circulars. Always check the admitting university's official refund document before paying any fee.
          </p>
          <div class="flex flex-wrap gap-4 text-xs font-bold text-brand-red">
            <a href="https://www.ugc.gov.in/" target="_blank" rel="noopener noreferrer" class="underline inline-flex items-center gap-1">
              UGC Official Website <i class="ti ti-external-link" aria-hidden="true"></i>
            </a>
            <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="underline inline-flex items-center gap-1">
              UGC-DEB Portal <i class="ti ti-external-link" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs & Related Guides -->
    <section class="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7">
          <h2 class="font-poppins text-2xl font-bold text-brand-dark mb-5">${p.shortName} FAQs</h2>
          <div class="flex flex-col gap-3">
            ${faqHtml}
          </div>
        </div>
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="bg-[#F4F5F8] rounded-3xl p-6 border border-gray-200">
            <h2 class="font-poppins text-lg font-bold text-brand-dark mb-3">Related Blog Guides</h2>
            <ul class="space-y-3">
              ${blogLinksHtml}
            </ul>
          </div>
          <div class="bg-[#F4F5F8] rounded-3xl p-6 border border-gray-200">
            <h2 class="font-poppins text-lg font-bold text-brand-dark mb-3">Explore Other Programmes</h2>
            <div class="grid grid-cols-1 gap-2.5">
              ${relatedCards}
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

${footerCommon()}`;
}

function buildListingPage({ slug, levelLabel, title, description, h1, intro, items, otherUrl, otherLabel }) {
  const canonical = `https://online.edyoucate.in/${slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        isPartOf: { "@id": "https://online.edyoucate.in/#website" },
        about: { "@id": `${canonical}#service` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        inLanguage: "en-IN"
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: `${levelLabel} Admission Counselling in Surat`,
        serviceType: `University admission guidance for ${levelLabel} programmes`,
        description,
        url: canonical,
        provider: { "@id": "https://www.edyoucate.in/#organization" },
        areaServed: [
          { "@type": "City", name: "Surat" },
          { "@type": "Place", name: "Kamrej" }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://online.edyoucate.in/" },
          { "@type": "ListItem", position: 2, name: levelLabel, item: canonical }
        ]
      }
    ]
  };

  const cards = items
    .map(
      (p) => `<article class="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 flex flex-col justify-between hover:border-brand-red transition-colors">
        <div>
          <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-red bg-red-50 px-3 py-1 rounded-full mb-3">${p.levelLabel}</span>
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-2">${p.shortName}</h2>
          <p class="text-sm text-brand-muted leading-relaxed mb-4">${p.overview}</p>
          <p class="text-xs text-gray-600 mb-5"><strong>Duration:</strong> ${p.duration}</p>
        </div>
        <a href="/${p.slug}/" class="inline-flex items-center gap-2 font-bold text-sm text-brand-red hover:underline">
          <span>View ${p.shortName} Details</span>
          <i class="ti ti-arrow-right" aria-hidden="true"></i>
        </a>
      </article>`
    )
    .join("\n");

  return `${headCommon({ title, description, canonical, jsonLd })}

<body class="text-brand-text antialiased bg-brand-light" data-service="${slug}" data-service-category="programme_listing">
${navbarCommon()}

  <main id="main-content">
    <section class="bg-[#171731] text-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" class="mb-5">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-white/75">
            <li><a href="/" class="hover:text-white underline">Home</a></li>
            <li aria-hidden="true">/</li>
            <li class="text-white font-semibold" aria-current="page">${levelLabel}</li>
          </ol>
        </nav>
        <h1 class="font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">${h1}</h1>
        <p class="text-white/85 text-base lg:text-lg max-w-3xl leading-relaxed mb-6">${intro}</p>
        <div class="flex flex-wrap gap-3">
          <a href="/#faq-form"
            class="bg-[#E50000] hover:bg-[#C70000] text-white font-bold px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
            Find the Right Programme
          </a>
          <a href="${otherUrl}"
            class="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
            ${otherLabel}
          </a>
        </div>
      </div>
    </section>

    <section class="py-14 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        ${cards}
      </div>
      <div class="max-w-6xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl p-6 text-sm text-brand-muted">
        <strong>Independent Consultancy Notice:</strong> edYOUcate is an independent education consultancy in Surat and Kamrej, not a degree-awarding university. Always verify university, exact programme, mode (Online or ODL), and session status at <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-brand-red font-semibold underline">https://deb.ugc.ac.in/</a>.
      </div>
    </section>
  </main>

${footerCommon()}`;
}

for (const p of PROGRAMMES) {
  const dir = path.join(ROOT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), buildProgrammePage(p), "utf8");
}

const ugItems = PROGRAMMES.filter((p) => p.level === "UG");
const pgItems = PROGRAMMES.filter((p) => p.level === "PG");

fs.mkdirSync(path.join(ROOT, "ug-programmes"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "ug-programmes", "index.html"),
  buildListingPage({
    slug: "ug-programmes",
    levelLabel: "Undergraduate (UG) Programmes",
    title: "Online & Distance UG Degree Programmes in Surat | edYOUcate",
    description:
      "Explore Online and ODL undergraduate degrees in Surat, including BBA, BCA, B.Com and BA, with independent admission guidance from edYOUcate.",
    h1: "Online & Distance Undergraduate (UG) Programmes in Surat",
    intro:
      "Compare 3-year Online and ODL bachelor's degree options after 10+2 across management, computer applications, commerce, and arts.",
    items: ugItems,
    otherUrl: "/pg-programmes/",
    otherLabel: "View Postgraduate (PG) Programmes"
  }),
  "utf8"
);

fs.mkdirSync(path.join(ROOT, "pg-programmes"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "pg-programmes", "index.html"),
  buildListingPage({
    slug: "pg-programmes",
    levelLabel: "Postgraduate (PG) Programmes",
    title: "Online & Distance PG Degree Programmes in Surat | edYOUcate",
    description:
      "Explore Online and ODL postgraduate degrees in Surat, including MBA, MCA, MA and M.Com, with independent admission guidance from edYOUcate.",
    h1: "Online & Distance Postgraduate (PG) Programmes in Surat",
    intro:
      "Compare 2-year Online and ODL master's degree pathways designed for graduates and working professionals in Surat and Kamrej.",
    items: pgItems,
    otherUrl: "/ug-programmes/",
    otherLabel: "View Undergraduate (UG) Programmes"
  }),
  "utf8"
);

function buildPrivacyPolicyPage() {
  const canonical = "https://online.edyoucate.in/privacy-policy/";
  const title = "Privacy Policy & Terms | edYOUcate Online & Distance Education";
  const description =
    "Read the Privacy Policy for online.edyoucate.in covering enquiry form data, phone and WhatsApp communication, cookies, consent controls and third-party analytics.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        isPartOf: { "@id": "https://online.edyoucate.in/#website" },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        inLanguage: "en-IN"
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://online.edyoucate.in/" },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: canonical }
        ]
      }
    ]
  };

  return `${headCommon({ title, description, canonical, jsonLd })}

<body class="text-brand-text antialiased bg-brand-light" data-service="privacy_policy" data-service-category="legal_information">
${navbarCommon()}

  <main id="main-content">
    <section class="bg-[#171731] text-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" class="mb-5">
          <ol class="flex flex-wrap items-center gap-2 text-xs text-white/75">
            <li><a href="/" class="hover:text-white underline">Home</a></li>
            <li aria-hidden="true">/</li>
            <li class="text-white font-semibold" aria-current="page">Privacy Policy</li>
          </ol>
        </nav>

        <div class="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold mb-4">
          <span>Privacy &amp; Data Protection · Draft Pending Legal Review</span>
        </div>

        <h1 class="font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
          Privacy Policy &amp; Terms of Use
        </h1>
        <p class="text-white/85 text-base lg:text-lg leading-relaxed">
          Last updated: December 30, 2026 &bull; Applies to <strong>online.edyoucate.in</strong>
        </p>
      </div>
    </section>

    <section class="py-14 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto space-y-8">
        <article class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 space-y-4">
          <h2 class="font-poppins text-2xl font-bold text-brand-dark">1. Information We Collect &amp; How It Is Used</h2>
          <p class="text-sm text-brand-muted leading-relaxed">
            edYOUcate &ndash; A Great Place For Education respects your privacy. You can browse informational pages on <strong>online.edyoucate.in</strong> without submitting personal contact details. Personal information is collected only when you voluntarily complete our online and distance degree counselling form or contact us directly via phone, WhatsApp, or email.
          </p>
          <ul class="list-disc pl-5 space-y-2.5 text-sm text-brand-muted leading-relaxed">
            <li>
              <strong>Enquiry Form Details:</strong> When you submit our counselling form, we collect your name, WhatsApp/phone number, current education or employment status, preferred Surat counselling location, study mode preference (Regular, Distance, or Online), and programme interest solely to provide academic counselling and compare university options.
            </li>
            <li>
              <strong>Secure POST Submission &amp; Consent:</strong> The enquiry form requires your explicit unchecked-by-default consent before submission and transmits form fields inside a secure <strong>POST</strong> request body (never appended as URL query parameters). Submitted student names, phone numbers, and academic details are not shared with analytics tags or written to application logs.
            </li>
            <li>
              <strong>Phone &amp; WhatsApp Communication:</strong> With your consent, our counsellors may contact you by voice call or WhatsApp on <a href="tel:08866230077" class="text-brand-red underline font-semibold">08866230077</a> (Ghod Dod Road) or <a href="tel:08866230088" class="text-brand-red underline font-semibold">08866230088</a> (Kamrej) regarding online/ODL degree eligibility, UGC-DEB verification steps, university documentation, and fee information. When direct CRM webhook forwarding is unavailable, the form assists with a pre-filled WhatsApp handoff initiated by you.
            </li>
            <li>
              <strong>Students Under 18:</strong> If you are under 18 years of age, please review programme options and submit consultation enquiries together with a parent or legal guardian.
            </li>
          </ul>
        </article>

        <article id="cookies" class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 space-y-4">
          <h2 class="font-poppins text-2xl font-bold text-brand-dark">2. Cookies, Consent Controls &amp; Third-Party Integrations</h2>
          <p class="text-sm text-brand-muted leading-relaxed">
            We use essential browser storage (<code>edyoucate_consent_v1</code>) solely to remember your privacy choices. Optional analytics and marketing scripts remain gated until you grant consent via Google Consent Mode v2 controls:
          </p>
          <ul class="list-disc pl-5 space-y-2.5 text-sm text-brand-muted leading-relaxed">
            <li>
              <strong>Tag Management &amp; Analytics:</strong> Google Tag Manager (<code>GTM-5XBBPXMT</code>), Google Analytics 4, and Microsoft Clarity (<code>zm8w6g5chq</code>) may run subject to your Analytics cookie preference to measure anonymised site usage and aggregated navigation or enquiry-intent counts (such as page views, form errors, and button clicks without personal identifiers).
            </li>
            <li>
              <strong>Marketing Measurement:</strong> Meta Pixel (<code>402878592104160</code>) is loaded only when Marketing cookies are accepted.
            </li>
            <li>
              <strong>Media &amp; External Assets:</strong> Counselling overview videos use privacy-enhanced YouTube click-to-play previews (<code>youtube-nocookie.com</code>) that connect only when you choose to play the video. Live blog previews fetch public article summaries from <code>blog.edyoucate.in</code>. Typography styles load via Google Fonts.
            </li>
            <li>
              <strong>Managing or Withdrawing Consent:</strong> You can accept all cookies, choose essential cookies only, customise preferences, or withdraw previously granted consent at any time using the <button type="button" data-open-consent class="text-brand-red font-semibold underline cursor-pointer">Cookie Preferences</button> button in the footer.
            </li>
          </ul>
        </article>

        <article id="rights" class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 space-y-4">
          <h2 class="font-poppins text-2xl font-bold text-brand-dark">3. Data Sharing, Retention &amp; Your Choices</h2>
          <ul class="list-disc pl-5 space-y-2.5 text-sm text-brand-muted leading-relaxed">
            <li>
              <strong>No Third-Party Lead Brokerage:</strong> We do not sell student contact details or personal enquiry submissions to third-party marketing lists. Information shared with our counsellors is used for admission guidance and application support at your request.
            </li>
            <li>
              <strong>Data Retention (Subject to Management Confirmation):</strong> Enquiry records received via official office WhatsApp, phone, or configured CRM channels are retained only as long as reasonably necessary to respond to your counselling request and maintain admission support records, subject to formal retention schedules approved by edYOUcate management.
            </li>
            <li>
              <strong>Access, Correction &amp; Deletion:</strong> To review, update, or request deletion of contact information you shared with us, email <a href="mailto:info@edyoucate.in" class="text-brand-red underline font-semibold">info@edyoucate.in</a> or contact our Surat Head Office.
            </li>
          </ul>
        </article>

        <article id="terms" class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 space-y-4">
          <h2 class="font-poppins text-2xl font-bold text-brand-dark">4. Independent Consultancy Disclosure &amp; Terms</h2>
          <p class="text-sm text-brand-muted leading-relaxed">
            edYOUcate is an <strong>independent education consultancy</strong> operating in Surat and Kamrej, Gujarat. We are not a degree-awarding university, statutory regulator, or government body.
          </p>
          <ul class="list-disc pl-5 space-y-2.5 text-sm text-brand-muted leading-relaxed">
            <li>
              <strong>University Authority &amp; UGC-DEB Verification:</strong> Admissions, curriculum rules, examinations, results, and degree awards are governed solely by the admitting university. Always verify university entitlement, exact programme title, mode (Online or ODL), and valid academic session directly on <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-brand-red underline font-semibold">https://deb.ugc.ac.in/</a>.
            </li>
            <li>
              <strong>Fees &amp; Refunds:</strong> Tuition, registration, and examination fees are determined by each admitting university, and fee refunds are governed strictly by the admitting university&rsquo;s refund rules and applicable <a href="https://www.ugc.gov.in/" target="_blank" rel="noopener noreferrer" class="text-brand-red underline font-semibold">UGC</a> policies. Any optional consultancy terms or fees, if applicable, are communicated clearly in writing prior to engagement.
            </li>
            <li>
              <strong>No Guaranteed Outcomes:</strong> We provide structured information and application support; we do not guarantee university admission, examination outcomes, or job placements.
            </li>
          </ul>
        </article>

        <article id="contact-privacy" class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 space-y-3">
          <h2 class="font-poppins text-2xl font-bold text-brand-dark">5. Contact &amp; Office Details</h2>
          <p class="text-sm text-brand-muted"><strong>Operating Hours:</strong> Monday &ndash; Saturday, 10:30 AM &ndash; 6:00 PM IST (Sunday Closed)</p>
          <p class="text-sm text-brand-muted"><strong>Surat Head Office:</strong> C-1 Purnima Society, Near Kotak House, Ghod Dod Road, Surat &ndash; 395007 &bull; <a href="tel:08866230077" class="text-brand-red underline font-semibold">08866230077</a></p>
          <p class="text-sm text-brand-muted"><strong>Kamrej Branch Office:</strong> 441, 4th Floor Kashi Plaza, Kamrej Char Rasta, Kamrej, Surat &ndash; 394180 &bull; <a href="tel:08866230088" class="text-brand-red underline font-semibold">08866230088</a></p>
          <p class="text-sm text-brand-muted"><strong>Email:</strong> <a href="mailto:info@edyoucate.in" class="text-brand-red underline font-semibold">info@edyoucate.in</a></p>
        </article>
      </div>
    </section>
  </main>

${footerCommon()}`;
}

fs.mkdirSync(path.join(ROOT, "privacy-policy"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "privacy-policy", "index.html"),
  buildPrivacyPolicyPage(),
  "utf8"
);

console.log(`Generated ${PROGRAMMES.length} programme pages + 2 listing pages + privacy policy page.`);
