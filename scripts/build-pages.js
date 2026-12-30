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
      "Compare Online MBA and ODL MBA admission options in Surat with independent counselling from edYOUcate. Check eligibility, duration, UGC-DEB verification and total costs.",
    h1: "Online & Distance MBA Admission Guidance in Surat",
    overview:
      "An Online MBA or ODL MBA is a postgraduate management degree suited to graduates and working professionals who want to build management, finance, marketing, HR, operations, or analytics skills without leaving their job. edYOUcate helps learners in Surat and Kamrej compare eligible university options, specialisations, and total programme costs before applying.",
    duration: "2 Years (4 Semesters); maximum completion window varies by university (typically up to 4 years per UGC regulations).",
    eligibility:
      "Bachelor's degree (minimum 3 years) in any discipline from a UGC-recognised university. Universities commonly require 45%–50% aggregate marks (subject to category/work-experience norms).",
    modes: "Online (live/recorded LMS classes + online proctored or CBT exams) and Open & Distance Learning (ODL — self-learning materials + examination-centre term-end exams).",
    assessments:
      "Typically includes continuous internal assessments (assignments, case quizzes, or projects) plus end-semester examinations conducted either online (for Online mode) or at designated centres (for ODL mode).",
    universities: [
      { name: "Manipal University, Jaipur", mode: "Online", note: "Verify current session Online MBA recognition on deb.ugc.ac.in." },
      { name: "Jain University", mode: "Online", note: "Multiple MBA specialisations; confirm official syllabus and fees." },
      { name: "Lovely Professional University", mode: "Online & ODL", note: "Compare LMS delivery, exam mode, and semester fees." },
      { name: "Amity University", mode: "Online", note: "Confirm current intake eligibility and specialisation availability." },
      { name: "Chandigarh University", mode: "Online & ODL", note: "Verify exact programme & academic session on deb.ugc.ac.in." },
      { name: "IGNOU", mode: "ODL & Online", note: "Public central open university; check regional centre & exam rules." }
    ],
    blogLinks: [
      {
        title: "Online MBA Admission: Eligibility, Fees and University Selection",
        url: "https://blog.edyoucate.in/online-mba-admission-guide.html"
      },
      {
        title: "How to Check UGC Recognition for Online Degrees",
        url: "https://blog.edyoucate.in/how-to-check-ugc-recognition.html"
      }
    ],
    faqs: [
      {
        q: "Is an Online MBA valid for working professionals in India?",
        a: "An Online or ODL MBA from a university holding valid UGC-DEB recognition for that specific programme, mode, and academic session is treated as equivalent to a conventional MBA under UGC (ODL Programmes and Online Programmes) Regulations, 2020. Always verify on deb.ugc.ac.in."
      },
      {
        q: "Do I need CAT or CMAT for an Online MBA?",
        a: "Many UGC-DEB recognised Online MBA universities admit candidates based on graduation eligibility without CAT/CMAT, though specific universities or executive tracks may have additional requirements."
      },
      {
        q: "Does edYOUcate award the MBA degree?",
        a: "No. edYOUcate is an independent education consultancy in Surat and Kamrej. The degree is awarded solely by the admitting university."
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
      "Explore Online MCA and distance computer applications degrees in Surat with edYOUcate. Check eligibility, bridge-course rules, duration and UGC-DEB verification.",
    h1: "Online & Distance MCA Admission Guidance in Surat",
    overview:
      "An Online MCA (Master of Computer Applications) is designed for graduates and IT professionals seeking deeper expertise in software development, databases, cloud computing, cybersecurity, or data analytics while continuing work or other commitments.",
    duration: "2 Years (4 Semesters) under current AICTE/UGC norms; verify maximum duration on the admitting university prospectus.",
    eligibility:
      "Passed BCA / B.Sc (CS/IT) / B.E. / B.Tech or Bachelor's degree with Mathematics at 10+2 or graduation level. Graduates from non-computing streams may be required by the university to complete a bridge course.",
    modes: "Primarily offered in Online mode (virtual labs, coding assignments, LMS lectures), with select universities offering ODL MCA subject to UGC-DEB approval.",
    assessments:
      "Combines continuous internal evaluation, practical/lab submissions or project work, and end-semester examinations per university assessment rules.",
    universities: [
      { name: "Manipal University, Jaipur", mode: "Online", note: "Confirm Mathematics/bridge-course eligibility before applying." },
      { name: "Jain University", mode: "Online", note: "Verify current intake MCA recognition on deb.ugc.ac.in." },
      { name: "Lovely Professional University", mode: "Online", note: "Review technical electives and project requirements." },
      { name: "Amity University", mode: "Online", note: "Check official LMS and exam schedule requirements." },
      { name: "IGNOU", mode: "ODL", note: "Confirm regional study centre and practical requirements." }
    ],
    blogLinks: [
      {
        title: "Online Degree Courses in Surat: How to Choose",
        url: "https://blog.edyoucate.in/online-degree-courses-in-surat.html"
      },
      {
        title: "How to Check UGC Recognition for Online Degrees",
        url: "https://blog.edyoucate.in/how-to-check-ugc-recognition.html"
      }
    ],
    faqs: [
      {
        q: "Can a B.Com or BA graduate apply for Online MCA?",
        a: "Many universities allow non-CS/non-Math graduates to apply for MCA provided they complete a prescribed bridge course, depending on the admitting university's eligibility rules."
      },
      {
        q: "How are practicals handled in an Online MCA?",
        a: "Universities conduct virtual lab assessments, project evaluations, and practical submissions through their digital LMS or designated examination framework."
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
      "Explore Online BBA and ODL BBA undergraduate degree options in Surat with independent counselling from edYOUcate. Verify UGC-DEB status, eligibility and fees.",
    h1: "Online & Distance BBA Admission Guidance in Surat",
    overview:
      "An Online BBA (Bachelor of Business Administration) builds foundational skills in management, accounting, marketing, human resources, and business communication — suited to 12th-pass students, family-business learners, and working youth in Surat and Kamrej.",
    duration: "3 Years (6 Semesters); check university NEP honours/exit flexibility and maximum completion period.",
    eligibility:
      "10+2 (or equivalent, including recognised open schooling boards such as NIOS/GSEB/CBSE) from a recognised board. Minimum percentage criteria depend on the university.",
    modes: "Available in Online mode (digital LMS + online/CBT exams) and ODL mode (self-learning materials + centre-based exams) at UGC-DEB recognised institutions.",
    assessments:
      "Semester-wise internal assignments combined with term-end written or online proctored examinations as specified by the university.",
    universities: [
      { name: "Manipal University, Jaipur", mode: "Online", note: "Verify current session BBA recognition on deb.ugc.ac.in." },
      { name: "Jain University", mode: "Online", note: "Compare specialisations and total semester fee structure." },
      { name: "Amity University", mode: "Online", note: "Check official BBA curriculum and examination policy." },
      { name: "Chandigarh University", mode: "Online & ODL", note: "Confirm mode and session approval before registration." },
      { name: "Lovely Professional University", mode: "Online", note: "Review official prospectus and refund guidelines." }
    ],
    blogLinks: [
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      },
      {
        title: "Online Degree Courses in Surat: How to Choose",
        url: "https://blog.edyoucate.in/online-degree-courses-in-surat.html"
      }
    ],
    faqs: [
      {
        q: "Can NIOS 12th pass students apply for Online BBA?",
        a: "Students who have completed 10+2 from a recognised board such as NIOS, GSEB, or CBSE are generally eligible, subject to the admitting university's minimum marks criteria."
      },
      {
        q: "Is an Online BBA valid for pursuing an MBA later?",
        a: "Yes, provided the Online or ODL BBA is awarded by a university holding valid UGC-DEB recognition for the relevant academic session."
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
      "Compare Online BCA and ODL BCA courses in Surat with edYOUcate. Review eligibility, programming curriculum, exam format and UGC-DEB portal verification.",
    h1: "Online & Distance BCA Admission Guidance in Surat",
    overview:
      "An Online BCA (Bachelor of Computer Applications) covers programming fundamentals, database management, web technologies, networking, and software concepts — allowing students and early-career tech learners to earn an undergraduate IT degree flexibly.",
    duration: "3 Years (6 Semesters), subject to university academic regulations.",
    eligibility:
      "10+2 (or equivalent) from a recognised board. Some universities require Mathematics or Computer Applications at 10+2 level, while others admit students from any stream.",
    modes: "Primarily delivered in Online mode via LMS and virtual labs; select institutions also offer ODL BCA where approved by UGC-DEB.",
    assessments:
      "Includes continuous assignments, practical/project work, and semester-end examinations administered by the university.",
    universities: [
      { name: "Manipal University, Jaipur", mode: "Online", note: "Verify Mathematics/stream requirement on official prospectus." },
      { name: "Lovely Professional University", mode: "Online", note: "Confirm current UGC-DEB recognition on deb.ugc.ac.in." },
      { name: "Amity University", mode: "Online", note: "Review semester tuition and exam fee breakdown." },
      { name: "Chandigarh University", mode: "Online", note: "Check Online BCA syllabus and project structure." },
      { name: "IGNOU", mode: "ODL & Online", note: "Confirm regional centre and practical lab schedules." }
    ],
    blogLinks: [
      {
        title: "Online Degree Courses in Surat: How to Choose",
        url: "https://blog.edyoucate.in/online-degree-courses-in-surat.html"
      },
      {
        title: "How to Check UGC Recognition for Online Degrees",
        url: "https://blog.edyoucate.in/how-to-check-ugc-recognition.html"
      }
    ],
    faqs: [
      {
        q: "Can Commerce or Arts 12th-pass students take Online BCA?",
        a: "Several universities accept 10+2 students from any stream (Commerce, Arts, or Science), though a few require Mathematics at 10+2. edYOUcate helps you verify stream-specific eligibility before applying."
      },
      {
        q: "Can I pursue MCA after an Online BCA?",
        a: "Yes, a UGC-DEB recognised Online or ODL BCA meets standard graduation eligibility for MCA and other postgraduate degrees."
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
      "Compare Online B.Com and distance B.Com degrees in Surat with edYOUcate. Check eligibility, duration, study modes, total fees and UGC-DEB verification.",
    h1: "Online & Distance B.Com Admission Guidance in Surat",
    overview:
      "Online and ODL B.Com (Bachelor of Commerce) programmes cover financial accounting, corporate law, taxation, auditing, economics, and business finance. Ideal for students preparing for CA/CS/CMA, working in accounts/commerce, or managing family businesses in Surat.",
    duration: "3 Years (6 Semesters); confirm NEP credit structure and maximum validity with the university.",
    eligibility:
      "10+2 (or equivalent) from a recognised board. Open to Commerce and non-Commerce streams at most universities.",
    modes: "Widely offered in both Online mode (digital LMS) and ODL mode (self-learning materials + examination centres).",
    assessments:
      "Internal assignments/quizzes and term-end examinations conducted online or at exam centres depending on the chosen mode.",
    universities: [
      { name: "Manipal University, Jaipur", mode: "Online", note: "Confirm current session Online B.Com recognition on deb.ugc.ac.in." },
      { name: "Jain University", mode: "Online", note: "Compare electives such as Accounting & Finance." },
      { name: "Amity University", mode: "Online", note: "Review official fee schedule and refund terms." },
      { name: "IGNOU", mode: "ODL & Online", note: "Check regional centre & exam centre availability near Surat." },
      { name: "Kurukshetra University", mode: "ODL & Online", note: "Verify current session UGC-DEB entitlement." }
    ],
    blogLinks: [
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      },
      {
        title: "How to Check UGC Recognition for Online Degrees",
        url: "https://blog.edyoucate.in/how-to-check-ugc-recognition.html"
      }
    ],
    faqs: [
      {
        q: "Can I pursue Online or ODL B.Com alongside CA, CS, or a full-time job?",
        a: "Yes. Both Online and ODL B.Com programmes do not mandate daily campus attendance, making them practical alongside professional exams or employment (verify exam dates to avoid clashes)."
      },
      {
        q: "How do I compare total fees for Online B.Com?",
        a: "Check semester tuition, one-time registration charges, and per-semester examination fees in the university's official prospectus."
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
      "Online and ODL BA (Bachelor of Arts) degrees offer flexible undergraduate study across humanities and social sciences such as English, Economics, Political Science, History, Sociology, Psychology, and Journalism.",
    duration: "3 Years (6 Semesters), subject to the admitting university's academic regulations.",
    eligibility:
      "10+2 (or equivalent) from a recognised board (CBSE, GSEB, NIOS, or state boards).",
    modes: "Available in Online mode and ODL mode across recognised central, state, and private universities.",
    assessments:
      "Term-end examinations combined with continuous internal assignments as defined by the university.",
    universities: [
      { name: "IGNOU", mode: "ODL & Online", note: "Wide humanities subject choices; verify regional/exam centre." },
      { name: "Lovely Professional University", mode: "Online & ODL", note: "Check available subject combinations and fees." },
      { name: "Amity University", mode: "Online", note: "Verify current session Online BA approval on deb.ugc.ac.in." },
      { name: "Kurukshetra University", mode: "ODL & Online", note: "Verify current academic session status." }
    ],
    blogLinks: [
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      }
    ],
    faqs: [
      {
        q: "Is an Online or ODL BA accepted for UPSC, GPSC, or other competitive exams?",
        a: "Degrees from UGC-DEB recognised universities are generally accepted for civil service and competitive examinations, subject to the specific recruiting authority's notification."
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
      "Online and ODL MA (Master of Arts) programmes allow graduates to pursue postgraduate specialisation in subjects such as English, Economics, Political Science, Sociology, Psychology, History, or Public Administration while managing work or exam preparation.",
    duration: "2 Years (4 Semesters) under standard UGC postgraduate norms.",
    eligibility:
      "Bachelor's degree in any discipline from a UGC-recognised university (certain subject specialisations may prefer relevant undergraduate background).",
    modes: "Offered in Online and ODL modes by eligible universities; verify exact subject and mode on deb.ugc.ac.in.",
    assessments:
      "Continuous internal assignments and term-end examinations (online proctored or centre-based depending on mode).",
    universities: [
      { name: "IGNOU", mode: "ODL & Online", note: "Extensive MA disciplines; verify current session status." },
      { name: "Lovely Professional University", mode: "Online & ODL", note: "Check available MA subjects and fees." },
      { name: "Chandigarh University", mode: "Online & ODL", note: "Confirm exact MA subject entitlement on deb.ugc.ac.in." },
      { name: "Amity University", mode: "Online", note: "Review official syllabus and LMS exam pattern." }
    ],
    blogLinks: [
      {
        title: "How to Check UGC Recognition for Online Degrees",
        url: "https://blog.edyoucate.in/how-to-check-ugc-recognition.html"
      }
    ],
    faqs: [
      {
        q: "Can a Commerce or Science graduate pursue an Online MA?",
        a: "Most universities permit graduates from any recognised stream to enrol in MA programmes such as English, History, Political Science, or Public Administration, subject to university rules."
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
      "Online and ODL M.Com (Master of Commerce) programmes deepen knowledge in corporate accounting, financial management, taxation, business research, and banking — well suited to commerce graduates, accounting professionals, and educators.",
    duration: "2 Years (4 Semesters), subject to admitting university regulations.",
    eligibility:
      "Bachelor's degree in Commerce, Management (B.Com/BBA), or equivalent degree from a UGC-recognised university (verify stream flexibility per university).",
    modes: "Offered in Online mode and ODL mode across recognised Indian universities.",
    assessments:
      "Internal assignments/assessments plus term-end semester examinations conducted under university guidelines.",
    universities: [
      { name: "Manipal University, Jaipur", mode: "Online", note: "Verify current session Online M.Com status on deb.ugc.ac.in." },
      { name: "Jain University", mode: "Online", note: "Compare electives and total programme cost." },
      { name: "Lovely Professional University", mode: "Online & ODL", note: "Review official prospectus and fee breakdown." },
      { name: "IGNOU", mode: "ODL & Online", note: "Confirm regional centre and exam schedules." }
    ],
    blogLinks: [
      {
        title: "Distance Education in Surat: A Student's Guide",
        url: "https://blog.edyoucate.in/distance-education-in-surat.html"
      }
    ],
    faqs: [
      {
        q: "How is Online M.Com different from Online MBA?",
        a: "M.Com focuses deeply on accounting, taxation, finance, and commerce theory, whereas MBA provides broader managerial training across strategy, marketing, HR, operations, and finance."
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
  <link rel="stylesheet" href="/css/style.css" />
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
          <img src="/images/logo-resize.webp" alt="edYOUcate Online &amp; Distance Education" width="240" height="60"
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
          <a href="/#degree-finder" data-track-cta="subpage_navbar_counselling"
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
          <a href="/#degree-finder" data-track-cta="subpage_mobile_counselling"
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
          <div class="text-2xl font-extrabold font-poppins mb-3">edYOUcate</div>
          <p class="text-white/75 text-sm leading-relaxed">
            Independent online and distance education consultancy in Surat and Kamrej — not a degree-awarding university.
          </p>
        </div>
        <div>
          <h3 class="font-bold text-sm uppercase tracking-wider mb-3">UG Programmes</h3>
          <ul class="space-y-2 text-sm text-white/75">
            <li><a href="/ug-programmes/" class="hover:text-white">All UG Programmes</a></li>
            <li><a href="/online-bba/" class="hover:text-white">Online BBA</a></li>
            <li><a href="/online-bca/" class="hover:text-white">Online BCA</a></li>
            <li><a href="/online-bcom/" class="hover:text-white">Online B.Com</a></li>
            <li><a href="/online-ba/" class="hover:text-white">Online BA</a></li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-sm uppercase tracking-wider mb-3">PG Programmes</h3>
          <ul class="space-y-2 text-sm text-white/75">
            <li><a href="/pg-programmes/" class="hover:text-white">All PG Programmes</a></li>
            <li><a href="/online-mba/" class="hover:text-white">Online MBA</a></li>
            <li><a href="/online-mca/" class="hover:text-white">Online MCA</a></li>
            <li><a href="/online-ma/" class="hover:text-white">Online MA</a></li>
            <li><a href="/online-mcom/" class="hover:text-white">Online M.Com</a></li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-sm uppercase tracking-wider mb-3">Offices in Surat</h3>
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

      <div class="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/75">
        <p>© 2026 edYOUcate. Independent Education Consultancy (not a degree-awarding university).</p>
        <div class="flex items-center gap-4">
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

  const uniRows = p.universities
    .map(
      (u) => `<div class="bg-white border border-gray-200 rounded-2xl p-5">
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <h3 class="font-poppins font-bold text-brand-dark text-base">${u.name}</h3>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-brand-red border border-red-200">${u.mode}</span>
        </div>
        <p class="text-xs text-brand-muted leading-relaxed">${u.note}</p>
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
          <a href="/#degree-finder" data-track-cta="${p.slug}_hero_counselling"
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
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Eligibility Requirements</h2>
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

    <!-- Eligible University Options & Consultancy Disclosure -->
    <section class="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-200">
      <div class="max-w-6xl mx-auto">
        <div class="mb-8">
          <h2 class="font-poppins text-2xl sm:text-3xl font-bold text-brand-dark mb-3">
            Eligible University Options &amp; Actual Awarding Institution
          </h2>
          <p class="text-sm text-brand-muted max-w-3xl leading-relaxed">
            <strong>Important:</strong> edYOUcate is an independent admission consultancy in Surat and Kamrej, not a degree-awarding university. Your degree is conferred exclusively by the admitting university. Always verify the university, exact ${p.shortName} programme, study mode, and valid academic session directly on
            <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-brand-red font-semibold underline">https://deb.ugc.ac.in/</a>.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          ${uniRows}
        </div>
      </div>
    </section>

    <!-- Fees, Refund Policy & Official Sources -->
    <section class="py-14 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Fee Structure &amp; Official Sources</h2>
          <p class="text-sm text-brand-muted leading-relaxed mb-4">
            Tuition fees, registration fees, and examination charges are determined by each university and vary by intake session and payment plan (semester-wise vs annual). Rather than quoting unverified estimates, edYOUcate reviews each university's current official fee circular with you during counselling.
          </p>
          <a href="https://deb.ugc.ac.in/" target="_blank" rel="noopener noreferrer" class="text-xs font-bold uppercase tracking-wider text-brand-red underline inline-flex items-center gap-1">
            Verify University Status on UGC-DEB <i class="ti ti-external-link" aria-hidden="true"></i>
          </a>
        </div>

        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
          <h2 class="font-poppins text-xl font-bold text-brand-dark mb-3">Refund Policy &amp; Regulatory Sources</h2>
          <p class="text-sm text-brand-muted leading-relaxed mb-4">
            Admission cancellations and fee refunds are governed by the admitting university's official refund policy and applicable University Grants Commission (UGC) fee-refund notifications. Always review the university's published refund schedule before paying tuition fees.
          </p>
          <div class="flex flex-wrap gap-4 text-xs font-bold text-brand-red">
            <a href="https://www.ugc.gov.in/" target="_blank" rel="noopener noreferrer" class="underline inline-flex items-center gap-1">
              UGC Official Portal <i class="ti ti-external-link" aria-hidden="true"></i>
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
          <a href="/#degree-finder" data-track-cta="${slug}_find_programme"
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

console.log(`Generated ${PROGRAMMES.length} programme pages + 2 listing pages.`);
