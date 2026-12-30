const EP_DATA = {
  regular: {
    info: "Regular courses require physical attendance at a UGC-affiliated college. Best for students who prefer classroom learning and full campus life.",
    levels: [
      {
        label: "After 10th — Diploma & Vocational",
        subgroups: [
          {
            label: "Diploma Courses",
            courses: [
              "Engineering Diploma",
              "Polytechnic",
              "ITI Trades",
              "Paramedical Diploma",
              "Hotel Management Diploma",
            ],
          },
          {
            label: "Vocational Courses",
            courses: [
              "Computer Applications",
              "Retail Management",
              "Agriculture",
              "Fashion Designing",
              "Beauty & Wellness",
              "Healthcare",
            ],
          },
        ],
      },
      {
        label: "After 12th — Science Stream",
        subgroups: [
          {
            label: "Engineering & Technology",
            courses: [
              "B.Tech / BE — Computer Science",
              "B.Tech / BE — Mechanical",
              "B.Tech / BE — Civil",
              "B.Tech / BE — Electrical",
              "B.Tech / BE — Electronics",
              "B.Tech / BE — AI & Data Science",
            ],
          },
          {
            label: "Medical & Healthcare",
            courses: [
              "MBBS",
              "BDS — Dental",
              "BAMS — Ayurvedic",
              "BHMS — Homeopathic",
              "B.Sc Nursing",
              "B.Pharm — Pharmacy",
              "BPT — Physiotherapy",
              "BMLT — Medical Lab Technology",
            ],
          },
          {
            label: "Science & Others",
            courses: [
              "B.Sc Biotechnology",
              "B.Sc Agriculture",
              "B.Arch — Architecture",
              "B.Sc Computer Science",
              "B.Sc Mathematics",
              "B.Sc Physics",
              "B.Sc Chemistry",
              "Aviation",
            ],
          },
        ],
      },
      {
        label: "After 12th — Commerce Stream",
        subgroups: [
          {
            label: "Commerce & Management",
            courses: [
              "B.Com General",
              "B.Com Accounting & Finance",
              "BBA — Business Administration",
              "BMS — Management Studies",
              "CA — Chartered Accountancy",
              "CS — Company Secretary",
              "CMA — Cost Accountant",
              "Economics (Hons.)",
              "Banking & Finance",
              "Digital Marketing",
            ],
          },
        ],
      },
      {
        label: "After 12th — Arts / Humanities Stream",
        subgroups: [
          {
            label: "Arts & Humanities",
            courses: [
              "BA General",
              "BA English",
              "BA Hindi",
              "BA History",
              "BA Political Science",
              "BA Sociology",
              "BA Psychology",
              "BA Economics",
              "BJMC — Journalism & Mass Communication",
              "BSW — Social Work",
              "BA LLB — Law",
              "Hotel Management",
              "Fashion Designing",
              "Fine Arts",
              "Animation & Multimedia",
            ],
          },
        ],
      },
      {
        label: "Undergraduate (UG) — All Streams",
        subgroups: [
          {
            label: "Commerce & Management",
            courses: [
              "B.Com",
              "BBA — Marketing",
              "BBA — Finance",
              "BBA — HR",
              "B.Com Accounting",
              "B.Com Banking & Insurance",
            ],
          },
          {
            label: "Arts & Humanities",
            courses: [
              "BA Psychology",
              "BA Sociology",
              "BA History",
              "BA Political Science",
              "BA English",
              "BA Economics",
              "BA Public Administration",
            ],
          },
          {
            label: "Computer & IT",
            courses: [
              "BCA",
              "B.Sc Computer Science",
              "B.Sc Cyber Security",
              "B.Sc Artificial Intelligence",
              "B.Sc Data Analytics",
              "B.Sc Cloud Computing",
            ],
          },
        ],
      },
      {
        label: "Postgraduate (PG) / Master's",
        subgroups: [
          {
            label: "Management",
            courses: [
              "MBA General",
              "MBA Marketing",
              "MBA Finance",
              "MBA HR",
              "MBA Operations",
              "MBA Business Analytics",
              "PGDM",
              "Executive MBA",
            ],
          },
          {
            label: "Commerce",
            courses: [
              "M.Com",
              "Master of Finance",
              "Master of Accounting",
              "Master of Banking & Insurance",
              "Master of Economics",
            ],
          },
          {
            label: "Computer & IT",
            courses: [
              "MCA",
              "M.Sc Information Technology",
              "M.Sc Cyber Security",
              "M.Sc Artificial Intelligence",
              "M.Sc Cloud Computing",
              "M.Sc Data Analytics",
            ],
          },
          {
            label: "Arts & Humanities",
            courses: [
              "MA English",
              "MA Hindi",
              "MA History",
              "MA Political Science",
              "MA Sociology",
              "MA Psychology",
              "MA Economics",
              "MA Public Administration",
            ],
          },
        ],
      },
    ],
  },
  distance: {
    info: "Open & Distance Learning (ODL) uses self-learning materials with exams at university-authorised centres. Always verify university, programme, mode & session on deb.ugc.ac.in.",
    levels: [
      {
        label: "Undergraduate (UG) Programs",
        subgroups: [
          {
            label: "Arts & Humanities",
            courses: [
              "BA General",
              "BA English",
              "BA Hindi",
              "BA History",
              "BA Economics",
              "BA Political Science",
              "BA Sociology",
              "BA Psychology",
              "BA Public Administration",
              "BSW — Social Work",
            ],
          },
          {
            label: "Commerce & Management",
            courses: [
              "B.Com General",
              "B.Com Accounting & Finance",
              "BBA — Business Administration",
            ],
          },
          {
            label: "Computer & IT",
            courses: [
              "BCA — Computer Applications",
              "B.Sc Computer Science",
              "B.Sc Information Technology",
            ],
          },
          {
            label: "Science & Others",
            courses: [
              "B.Sc Mathematics",
              "B.Sc General",
              "B.Lib — Library Science",
            ],
          },
        ],
      },
      {
        label: "Postgraduate (PG) Programs",
        subgroups: [
          {
            label: "Arts & Humanities",
            courses: [
              "MA English",
              "MA Hindi",
              "MA History",
              "MA Economics",
              "MA Political Science",
              "MA Sociology",
              "MA Psychology",
              "MA Public Administration",
              "MSW — Social Work",
            ],
          },
          {
            label: "Commerce & Management",
            courses: [
              "M.Com",
              "MBA (ODL)",
              "PGDBA — Business Administration",
              "PGDHRM — HR Management",
              "PGDMM — Marketing Management",
              "PGDFM — Financial Management",
            ],
          },
          {
            label: "Computer & IT",
            courses: [
              "MCA (ODL)",
              "M.Sc Computer Science",
              "PGDCA — Computer Applications",
              "PGDIT — Information Technology",
            ],
          },
        ],
      },
      {
        label: "Diploma & Certificate Programs",
        subgroups: [
          {
            label: "Diploma Courses",
            courses: [
              "Diploma in Computer Application (DCA)",
              "Diploma in Business Management",
              "Diploma in Journalism",
              "Diploma in Tourism Management",
            ],
          },
          {
            label: "Certificate Courses",
            courses: [
              "Certificate in Computer Basics",
              "Certificate in Spoken English",
              "Certificate in Accounting (Tally)",
            ],
          },
        ],
      },
    ],
  },
  online: {
    info: "Online programmes are delivered digitally via LMS with live/recorded lectures and proctored online or centre exams. Verify current session recognition on deb.ugc.ac.in.",
    levels: [
      {
        label: "MBA Specialisations",
        subgroups: [
          {
            label: "MBA Programs",
            courses: [
              "MBA General Management",
              "MBA Marketing",
              "MBA Finance",
              "MBA Human Resource Management",
              "MBA Operations Management",
              "MBA Business Analytics",
              "MBA Digital Marketing",
              "MBA Healthcare Management",
              "MBA Logistics & Supply Chain",
              "MBA International Business",
              "MBA Banking & Finance",
              "MBA IT Management",
              "Executive MBA",
            ],
          },
        ],
      },
      {
        label: "BBA Programs",
        subgroups: [
          {
            label: "BBA Specialisations",
            courses: [
              "BBA General",
              "BBA Marketing",
              "BBA Finance",
              "BBA HR",
              "BBA Digital Marketing",
              "BBA Entrepreneurship",
            ],
          },
        ],
      },
      {
        label: "Computer & IT Programs",
        subgroups: [
          {
            label: "Postgraduate — Tech",
            courses: [
              "MCA",
              "M.Sc Computer Science",
              "M.Sc Data Science",
              "M.Sc Artificial Intelligence",
              "M.Sc Cyber Security",
              "M.Sc Information Technology",
            ],
          },
          {
            label: "Undergraduate — Tech",
            courses: [
              "BCA",
              "B.Sc Computer Science",
              "B.Sc Data Science",
              "B.Sc Information Technology",
            ],
          },
        ],
      },
      {
        label: "Commerce Programs",
        subgroups: [
          {
            label: "Commerce & Accounts",
            courses: [
              "B.Com General",
              "B.Com Accounting & Finance",
              "B.Com Banking & Insurance",
              "M.Com General",
              "M.Com Accounting & Finance",
            ],
          },
        ],
      },
      {
        label: "Arts & Humanities",
        subgroups: [
          {
            label: "Undergraduate Arts",
            courses: [
              "BA Liberal Arts",
              "BA English",
              "BA Journalism & Mass Communication",
              "BA Psychology",
              "BA Economics",
            ],
          },
          {
            label: "Postgraduate Arts",
            courses: [
              "MA English",
              "MA Economics",
              "MA Psychology",
              "MA Journalism",
              "MA Public Administration",
              "MA Sociology",
            ],
          },
        ],
      },
      {
        label: "Diploma & Certificate (Online)",
        subgroups: [
          {
            label: "PG Diplomas",
            courses: [
              "PGDCA — Computer Applications",
              "PGDBA — Business Administration",
              "PGDHRM — HR Management",
              "PGDMM — Marketing",
            ],
          },
        ],
      },
    ],
  },
};

let selectedMode = "distance";
let isSubmitting = false;
let lastSubmittedSignature = "";
let lastSubmittedAt = 0;

function selectMode(mode) {
  if (!EP_DATA[mode]) return;
  selectedMode = mode;

  ["regular", "distance", "online"].forEach((m) => {
    const btn = document.getElementById("mode-" + m);
    const icon = document.getElementById("icon-" + m);
    if (!btn) return;
    const isActive = m === mode;
    btn.setAttribute("aria-checked", String(isActive));

    if (isActive) {
      btn.className =
        "cursor-pointer border border-[#c81e1e] bg-red-50 rounded-xl p-3 text-center transition-all shadow-[0_0_0_1px_#c81e1e] flex flex-col items-center justify-center h-full focus:outline-none focus:ring-2 focus:ring-[#c81e1e]";
      if (btn.children[1])
        btn.children[1].className = "font-bold text-[13px] text-gray-900 leading-tight";
      if (btn.children[2])
        btn.children[2].className = "text-[9px] text-gray-600 mt-1 leading-tight";
      if (icon) {
        icon.classList.remove("text-gray-400");
        icon.classList.add("text-[#c81e1e]");
      }
    } else {
      btn.className =
        "cursor-pointer border border-gray-200 rounded-xl p-3 text-center transition-all hover:bg-gray-50 flex flex-col items-center justify-center h-full focus:outline-none focus:ring-2 focus:ring-[#c81e1e]";
      if (btn.children[1])
        btn.children[1].className = "font-bold text-[13px] text-gray-800 leading-tight";
      if (btn.children[2])
        btn.children[2].className = "text-[9px] text-gray-500 mt-1 leading-tight";
      if (icon) {
        icon.classList.remove("text-[#c81e1e]");
        icon.classList.add("text-gray-400");
      }
    }
  });

  const infoBox = document.getElementById("form-info-box");
  if (infoBox) infoBox.textContent = EP_DATA[mode].info;

  buildLevelSelect(mode);
}

function buildLevelSelect(mode) {
  const lvl = document.getElementById("form-level");
  if (!lvl) return;
  lvl.innerHTML =
    '<option value="" disabled selected hidden>Select your education level...</option>';
  EP_DATA[mode].levels.forEach((lv, i) => {
    const op = document.createElement("option");
    op.value = i;
    op.textContent = lv.label;
    lvl.appendChild(op);
  });
  lvl.value = "";
  const subRow = document.getElementById("form-subgroup-row");
  const courseRow = document.getElementById("form-course-row");
  if (subRow) subRow.style.display = "none";
  if (courseRow) courseRow.style.display = "none";
}

function onLevelChange() {
  const lvlEl = document.getElementById("form-level");
  if (!lvlEl || lvlEl.value === "") return;
  const level = EP_DATA[selectedMode].levels[lvlEl.value];
  const sub = document.getElementById("form-subgroup");
  if (!sub || !level) return;

  sub.innerHTML = '<option value="" disabled selected hidden>Select stream...</option>';
  level.subgroups.forEach((sg, i) => {
    const op = document.createElement("option");
    op.value = i;
    op.textContent = sg.label;
    sub.appendChild(op);
  });
  sub.value = "";
  const subRow = document.getElementById("form-subgroup-row");
  const courseRow = document.getElementById("form-course-row");
  if (subRow) subRow.style.display = "block";
  if (courseRow) courseRow.style.display = "none";
}

function onSubgroupChange() {
  const lvlEl = document.getElementById("form-level");
  const sgEl = document.getElementById("form-subgroup");
  if (!lvlEl || !sgEl || lvlEl.value === "" || sgEl.value === "") return;
  const courses = EP_DATA[selectedMode].levels[lvlEl.value].subgroups[sgEl.value].courses;
  const csel = document.getElementById("form-course");
  if (!csel) return;

  csel.innerHTML = '<option value="" disabled selected hidden>Select course...</option>';
  courses.forEach((c) => {
    const op = document.createElement("option");
    op.value = c;
    op.textContent = c;
    csel.appendChild(op);
  });
  csel.value = "";
  const courseRow = document.getElementById("form-course-row");
  if (courseRow) courseRow.style.display = "block";
}

function setFieldInvalid(el, invalid) {
  if (!el) return;
  el.setAttribute("aria-invalid", String(invalid));
  el.classList.toggle("border-[#c81e1e]", invalid);
}

async function submitNewCtaForm(event) {
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  const nameInput = document.getElementById("form-name");
  const waInput = document.getElementById("form-wa");
  const statusSelect = document.getElementById("form-status");
  const branchSelect = document.getElementById("form-branch");
  const levelSelect = document.getElementById("form-level");
  const subgroupSelect = document.getElementById("form-subgroup");
  const courseSelect = document.getElementById("form-course");
  const consentInput = document.getElementById("form-consent");
  const consentWrap = document.getElementById("form-consent-wrap");
  const errorMsg = document.getElementById("form-error");
  const successBox = document.getElementById("form-success");
  const submitBtn = document.getElementById("form-submit-btn");

  if (!nameInput || !waInput || !levelSelect || !subgroupSelect || !courseSelect) return;

  const num = waInput.value.replace(/\D/g, "");
  const invalidFields = [];

  if (!nameInput.value.trim()) invalidFields.push("form-name");
  if (num.length < 10 || num.length > 13) invalidFields.push("form-wa");
  if (statusSelect && !statusSelect.value) invalidFields.push("form-status");
  if (branchSelect && !branchSelect.value) invalidFields.push("form-branch");
  if (!levelSelect.value) invalidFields.push("form-level");
  if (!subgroupSelect.value) invalidFields.push("form-subgroup");
  if (!courseSelect.value) invalidFields.push("form-course");
  if (!consentInput || !consentInput.checked) invalidFields.push("form-consent");

  [nameInput, waInput, statusSelect, branchSelect, levelSelect, subgroupSelect, courseSelect, consentInput].forEach(
    (el) => {
      if (el) setFieldInvalid(el, invalidFields.includes(el.id));
    }
  );
  if (consentWrap) {
    const consentInvalid = invalidFields.includes("form-consent");
    consentWrap.classList.toggle("border-[#c81e1e]", consentInvalid);
    consentWrap.classList.toggle("bg-red-50/40", consentInvalid);
  }

  if (invalidFields.length > 0) {
    if (errorMsg) {
      if (invalidFields.length === 1 && invalidFields[0] === "form-consent") {
        errorMsg.textContent =
          "Please tick the consent checkbox agreeing to the Privacy Policy before submitting.";
      } else if (num.length > 0 && (num.length < 10 || num.length > 13)) {
        errorMsg.textContent =
          "Please enter a valid 10-digit WhatsApp / phone number and complete all required fields.";
      } else {
        errorMsg.textContent =
          "Please complete all required fields and provide consent before submitting.";
      }
      errorMsg.classList.remove("hidden");
    }
    if (successBox) successBox.classList.add("hidden");
    if (window.edyoucateTrack) {
      window.edyoucateTrack.formError("counselling_form", invalidFields);
    }
    const firstBad = document.getElementById(invalidFields[0]);
    if (firstBad) firstBad.focus();
    return;
  }

  if (errorMsg) errorMsg.classList.add("hidden");

  const levelText = levelSelect.options[levelSelect.selectedIndex].text;
  const streamText = subgroupSelect.options[subgroupSelect.selectedIndex].text;
  const courseText = courseSelect.value;
  const modeText = selectedMode.charAt(0).toUpperCase() + selectedMode.slice(1);
  const statusText = statusSelect
    ? statusSelect.options[statusSelect.selectedIndex].text
    : "Not specified";
  const branchVal = branchSelect ? branchSelect.value : "ghod_dod_road";
  const branchLabel = branchSelect
    ? branchSelect.options[branchSelect.selectedIndex].text
    : "Ghod Dod Road, Surat";

  const config = window.EDYOUCATE_FORM_CONFIG || {};
  const postEndpoint =
    config.disablePost === true
      ? ""
      : typeof config.endpoint === "string" && config.endpoint.length > 0
        ? config.endpoint
        : "/api/enquiry";
  const signature = [selectedMode, levelText, courseText, branchVal, num.slice(-4)].join("|");
  const now = Date.now();
  if (isSubmitting || (signature === lastSubmittedSignature && now - lastSubmittedAt < 8000)) {
    if (errorMsg) {
      errorMsg.textContent =
        "Your enquiry was just processed. Please wait a moment before submitting again, or call 08866230077.";
      errorMsg.classList.remove("hidden");
    }
    return;
  }

  isSubmitting = true;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = postEndpoint ? "Submitting enquiry..." : "Opening WhatsApp...";
  }
  const targetWaNumber = branchVal === "kamrej" ? "918866230088" : "918866230077";
  const message =
    "Hi, I am " +
    nameInput.value.trim() +
    ". I would like to request free admission guidance.\n" +
    "Profile: " +
    statusText +
    "\nPreferred Branch: " +
    branchLabel +
    "\nStudy Mode: " +
    modeText +
    "\nEducation Level: " +
    levelText +
    "\nStream: " +
    streamText +
    "\nProgramme: " +
    courseText +
    "\nPhone: " +
    waInput.value.trim();

  const waUrl = "https://wa.me/" + targetWaNumber + "?text=" + encodeURIComponent(message);

  const openWhatsAppHandoff = () => {
    lastSubmittedSignature = signature;
    lastSubmittedAt = Date.now();

    window.open(waUrl, "_blank", "noopener,noreferrer");

    if (window.edyoucateTrack) {
      window.edyoucateTrack.whatsappClick({
        location: "degree_finder_handoff",
        branch: branchVal,
        service: "counselling_enquiry",
      });
    }

    if (successBox) {
      successBox.innerHTML =
        '<p class="font-bold text-emerald-900 text-xs">WhatsApp handoff opened.</p>' +
        '<p class="text-[11px] text-emerald-800 mt-1">Please send the pre-filled message in WhatsApp to connect with our counsellor (no automated CRM lead was recorded here). If WhatsApp did not open, <a href="' +
        waUrl +
        '" target="_blank" rel="noopener noreferrer" class="underline font-semibold">click here to open WhatsApp</a>, call <a href="tel:08866230077" class="underline font-semibold">08866230077</a>, or email <a href="mailto:info@edyoucate.in" class="underline font-semibold">info@edyoucate.in</a>.</p>';
      successBox.classList.remove("hidden");
    }
  };

  try {
    if (postEndpoint) {
      const response = await fetch(postEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          phone: waInput.value.trim(),
          status: statusText,
          branch: branchVal,
          study_mode: selectedMode,
          education_level: levelText,
          stream: streamText,
          programme: courseText,
          consent: true,
          page_path: window.location.pathname,
          site_host: window.location.hostname || "online.edyoucate.in",
        }),
      });

      // Local static servers without serverless API return 404/405 for /api/enquiry; preserve WhatsApp handoff safely
      if (response.status === 404 || response.status === 405) {
        openWhatsAppHandoff();
        return;
      }

      const result = await response.json().catch(() => null);

      if (response.status === 400) {
        if (result && Array.isArray(result.invalidFields) && result.invalidFields.length > 0) {
          result.invalidFields.forEach((fid) => setFieldInvalid(document.getElementById(fid), true));
          const firstField = document.getElementById(result.invalidFields[0]);
          if (firstField) firstField.focus();
        }
        if (errorMsg) {
          errorMsg.textContent =
            (result && result.message) ||
            "Please complete all required fields and accept the Privacy Policy consent.";
          errorMsg.classList.remove("hidden");
        }
        if (window.edyoucateTrack) {
          window.edyoucateTrack.formError(
            "counselling_form",
            (result && result.invalidFields) || ["server_validation"]
          );
        }
        return;
      }

      if (response.ok && result && result.crmConfigured === false && result.fallback === "whatsapp_handoff") {
        openWhatsAppHandoff();
        return;
      }

      const leadAccepted = Boolean(
        response.ok &&
          result &&
          (result.accepted === true ||
            result.leadAccepted === true ||
            result.status === "accepted")
      );

      if (!leadAccepted) {
        throw new Error((result && result.message) || "Lead acceptance not confirmed");
      }

      lastSubmittedSignature = signature;
      lastSubmittedAt = Date.now();

      if (window.edyoucateTrack) {
        window.edyoucateTrack.generateLead({
          leadAccepted: true,
          service: "counselling_enquiry",
          studyMode: selectedMode,
          branch: branchVal,
          level: levelText,
        });
        if (result.appointmentConfirmed === true) {
          window.edyoucateTrack.bookCounselling({
            appointmentConfirmed: true,
            service: "counselling_appointment",
            branch: branchVal,
            studyMode: selectedMode,
          });
        }
      }

      if (successBox) {
        successBox.innerHTML =
          '<p class="font-bold text-emerald-900 text-xs">Enquiry accepted. Our counsellor will contact you shortly.</p>' +
          '<p class="text-[11px] text-emerald-800 mt-1">Need immediate help? Call <a href="tel:08866230077" class="underline font-semibold">08866230077</a> or <a href="' +
          waUrl +
          '" target="_blank" rel="noopener noreferrer" class="underline font-semibold">open WhatsApp</a>.</p>';
        successBox.classList.remove("hidden");
      }
    } else {
      openWhatsAppHandoff();
    }
  } catch (err) {
    if (errorMsg) {
      errorMsg.innerHTML =
        'We could not submit your enquiry right now. Please call <a href="tel:08866230077" class="underline font-bold">08866230077</a>, email <a href="mailto:info@edyoucate.in" class="underline font-bold">info@edyoucate.in</a>, or <a href="' +
        waUrl +
        '" target="_blank" rel="noopener noreferrer" class="underline font-bold">message us on WhatsApp</a>.';
      errorMsg.classList.remove("hidden");
    }
    if (window.edyoucateTrack) {
      window.edyoucateTrack.formError("counselling_form", ["submission_network_error"]);
    }
  } finally {
    isSubmitting = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Find the Right Programme";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const formEl = document.getElementById("counselling-form");
  if (formEl) {
    formEl.noValidate = true;
    formEl.addEventListener("submit", submitNewCtaForm);
    formEl.addEventListener(
      "focusin",
      () => {
        if (window.edyoucateTrack) window.edyoucateTrack.formStart("counselling_form");
      },
      { once: true }
    );
  }
  const consentEl = document.getElementById("form-consent");
  const consentWrap = document.getElementById("form-consent-wrap");
  if (consentEl) {
    consentEl.addEventListener("change", () => {
      if (consentEl.checked) {
        setFieldInvalid(consentEl, false);
        if (consentWrap) {
          consentWrap.classList.remove("border-[#c81e1e]", "bg-red-50/40");
        }
      }
    });
  }
  selectMode("distance");
});
