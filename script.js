import { reviewIntake } from "./shared/intake-review.mjs";

const i18n = {
  en: {
    brandName: "ACC Case Management", brandSub: "Complaint Intake", trackStatus: "Track status",
    prototypeNoticeTitle: "Prototype only — do not use real case information",
    prototypeNoticeText: "This is not a secure complaint channel and does not submit complaints to the registry. Selected files are not uploaded or malware-scanned. Do not enter real personal data or select real evidence.",
    stage: "Stage 1 · Intake and registration", heroTitle: "Start a complaint clearly and securely",
    heroIntro: "Prepare your information, upload evidence, and submit it for registry review. You can save and return later.",
    private: "Private and secure", noFee: "No filing fee", saveDraft: "Save and resume", draftLabel: "Draft reference",
    resumeDraft: "Resume this draft", stepPrepare: "Prepare", stepComplete: "Complete", stepUpload: "Upload", stepReview: "Review",
    beforeStart: "Before you start", needTitle: "What you'll need",
    identityTitle: "Your details", identityText: "Full name, address or location, and a safe way to contact you.",
    respondentTitle: "The person or firm involved", respondentText: "Name, role, and the company or advocate details you know.",
    matterTitle: "A clear account", matterText: "What happened, when it happened, and any relevant court or matter reference.",
    evidenceTitle: "Supporting evidence", evidenceText: "Statements, receipts, correspondence, court documents, or other records.",
    intakeForm: "ACC complaint intake form", pdfEnglish: "PDF · English · 7 pages", downloadForm: "Download form",
    privacyNote: "Your information is handled according to the Kenya Data Protection Act.", continue: "Continue",
    fillOffline: "Fill offline or online", completeTitle: "Complete the complaint form", saved: "Draft saved",
    identityLegend: "A · Complainant identity", fullName: "Full name *", phone: "Phone number *", email: "Email address",
    safeContact: "Preferred safe contact method *", respondentLegend: "B · Respondent",
    respondentName: "Advocate / firm / employee name *", respondentRole: "Role or relationship",
    matterLegend: "C · Complaint details", description: "What happened? *", eventDate: "Event date or approximate period *",
    matterRef: "Matter or court reference, if known", consentLegend: "Consent and receipt",
    consentText: "I consent to the processing of my complaint and acknowledge the privacy notice. *", back: "Back",
    continueUpload: "Continue to upload", evidenceStep: "Supporting evidence", uploadTitle: "Upload your documents",
    dropFiles: "Drop files here or choose them", uploadHint: "PDF, DOCX, JPG, PNG · MP3, M4A · 25 MB per file",
    chooseFiles: "Choose files", audioTitle: "Optional voice note",
    audioDescription: "You can add an MP3 or M4A voice note to explain details that are difficult to write. It does not replace your written complaint.",
    chooseAudio: "Choose audio", emptyFileError: "This file is empty and was not added.",
    unsupportedFileError: "This file type is not supported and was not added.",
    oversizedFileError: "This file exceeds the 25 MB limit and was not added.",
    securityTitle: "Prototype file checks",
    securityText: "File type and size are checked in your browser. Files are not uploaded or malware-scanned in this prototype.",
    checksTitle: "Pre-submission checks", checkType: "File type and size (browser check)",
    checkIntake: "Required details and clarity", checkMalware: "Server malware scan (not connected)",
    checkDuplicate: "Duplicate lookup (not connected)", runChecks: "Run checks", finalStep: "Final step",
    validationFailed: "We couldn't complete the review. Please try again or request support.",
    reviewAgain: "Please review the highlighted items, make changes, and run checks again.",
    allClear: "No form issues were found by these basic checks. A registry officer still reviews every complaint.",
    urgentHelp: "An urgent concern was detected. This prototype cannot alert a registry officer; use official ACC channels immediately.",
    clarificationDone: "Thank you. Review your answers, then run the checks again.",
    reviewTitle: "Review and confirm", finalConfirm: "I confirm that the information above is accurate to the best of my knowledge.",
    submit: "Submit complaint", needHelp: "Need help with this form?", helpText: "Request a call, or get in-person help at a Huduma Centre.",
    requestSupport: "Request support", support: "Support", yourName: "Your name", contact: "Contact *",
    channel: "Preferred channel", urgency: "Urgency", topic: "What do you need help with?",
    hudumaText: "Assisted in-person intake at a Huduma Centre", sendRequest: "Send request",
    ticketCreated: "Support request received", ticketNumber: "Ticket number", responseTime: "Expected response time: within 1 business day.",
    done: "Done", clarification: "Clarification", issuesTitle: "A few details need attention", clarify: "Clarify", listen: "Listen",
    chatDisclaimer: "Rule-based prototype only; no AI is connected. It does not decide admissibility or jurisdiction. A human registry officer must review every complaint.",
    statusTracking: "Status tracking", statusTitle: "Complaint status", track: "Track", statusDraft: "Draft created",
    statusReceived: "Complaint submitted", statusRegistry: "Human registry review", statusScreening: "Ready for screening",
    submitted: "Submitted", receiptTitle: "Complaint received", receiptText: "Your complaint has been registered for review.",
    reference: "Reference number", close: "Close"
  },
  sw: {
    brandName: "Mfumo wa ACC", brandSub: "Usajili wa Malalamiko", trackStatus: "Fuata hali",
    prototypeNoticeTitle: "Kielelezo tu — usiweke taarifa halisi za kesi",
    prototypeNoticeText: "Hii si njia salama ya kuwasilisha malalamiko na haiyapeleki kwa rejista. Faili zilizochaguliwa hazipakwi wala kuchunguzwa kwa programu hasidi. Usiweke taarifa binafsi halisi au kuchagua ushahidi halisi.",
    stage: "Hatua ya 1 · Kuingiza na kusajili", heroTitle: "Anza malalamiko kwa uwazi na usalama",
    heroIntro: "Andaa taarifa zako, pakia ushahidi, na utume kwa ukaguzi wa rejista. Unaweza kuhifadhi na kurudi baadaye.",
    private: "Ni ya faragha na salama", noFee: "Hakuna ada ya faili", saveDraft: "Hifadhi na endelea", draftLabel: "Nambari ya rasimu",
    resumeDraft: "Endelea rasimu hii", stepPrepare: "Andaa", stepComplete: "Kamilisha", stepUpload: "Pakia", stepReview: "Kagua",
    beforeStart: "Kabla ya kuanza", needTitle: "Unachohitaji",
    identityTitle: "Taarifa zako", identityText: "Jina kamili, anwani au eneo, na njia salama ya kukupigia.",
    respondentTitle: "Mtu au kampuni iliyohusika", respondentText: "Jina, jukumu, na maelezo ya kampuni au mwanasheria unayojua.",
    matterTitle: "Hadithi wazi", matterText: "Nini kilitokea, ni lini, na rejea ya kesi au muda unaohusiana.",
    evidenceTitle: "Ushahidi wa kusaidia", evidenceText: "Taarifa, risiti, barua, hati za mahakama, au rekodi nyingine.",
    intakeForm: "Fomu ya malalamiko ya ACC", pdfEnglish: "PDF · Kiingereza · kurasa 7", downloadForm: "Pakua fomu",
    privacyNote: "Taarifa zako zinashughulikiwa kwa mujibu wa Sheria ya Ulinzi wa Data Kenya.", continue: "Endelea",
    fillOffline: "Jaza nje ya mtandao au mtandaoni", completeTitle: "Kamilisha fomu ya malalamiko", saved: "Rasimu imehifadhiwa",
    identityLegend: "A · Utambulisho wa mlalamikaji", fullName: "Jina kamili *", phone: "Nambari ya simu *", email: "Barua pepe",
    safeContact: "Njia unayopendelea ya mawasiliano *", respondentLegend: "B · Mhusika",
    respondentName: "Jina la mwanasheria / kampuni / mfanyakazi *", respondentRole: "Jukumu au uhusiano",
    matterLegend: "C · Maelezo ya malalamiko", description: "Nini kilitokea? *", eventDate: "Tarehe au muda wa tukio *",
    matterRef: "Rejea ya kesi au mahakama, ikiwa unayo", consentLegend: "Ridhaa na risiti",
    consentText: "Nakubali taarifa yangu ichakatwe na ninakubaliana na taarifa ya faragha. *", back: "Rudi",
    continueUpload: "Endelea kupakia", evidenceStep: "Ushahidi wa kusaidia", uploadTitle: "Pakia hati zako",
    dropFiles: "Weka faili hapa au chagua", uploadHint: "PDF, DOCX, JPG, PNG · MP3, M4A · 25 MB kwa faili",
    chooseFiles: "Chagua faili", audioTitle: "Sauti ya hiari",
    audioDescription: "Unaweza kuongeza sauti ya MP3 au M4A kueleza mambo ambayo ni vigumu kuyaandika. Haichukui nafasi ya maelezo yako yaliyoandikwa.",
    chooseAudio: "Chagua sauti", emptyFileError: "Faili hii haina maudhui na haijaongezwa.",
    unsupportedFileError: "Aina hii ya faili haitumiki na haijaongezwa.",
    oversizedFileError: "Faili hii inazidi kikomo cha MB 25 na haijaongezwa.",
    securityTitle: "Ukaguzi wa faili wa mfano",
    securityText: "Aina na ukubwa wa faili hukaguliwa kwenye kivinjari. Faili hazipakiwi wala kukaguliwa virusi katika mfano huu.",
    checksTitle: "Ukaguzi kabla ya kutuma", checkType: "Aina na ukubwa wa faili (kivinjari)",
    checkIntake: "Taarifa zinazohitajika na uwazi", checkMalware: "Ukaguzi wa virusi wa seva (haujaunganishwa)",
    checkDuplicate: "Utafutaji wa malalamiko yanayofanana (haujaunganishwa)",
    runChecks: "Anza ukaguzi", finalStep: "Hatua ya mwisho",
    validationFailed: "Hatukuweza kukamilisha ukaguzi. Tafadhali jaribu tena au omba msaada.",
    reviewAgain: "Kagua vipengee vilivyoangaziwa, rekebisha, kisha ukague tena.",
    allClear: "Ukaguzi huu wa msingi haukupata tatizo la fomu. Afisa wa rejista bado atakagua kila malalamiko.",
    urgentHelp: "Tatizo la dharura limegunduliwa. Mfano huu hauwezi kumjulisha afisa wa rejista; tumia njia rasmi za ACC mara moja.",
    clarificationDone: "Asante. Kagua majibu yako kisha uanze ukaguzi tena.",
    reviewTitle: "Kagua na uthibitishe", finalConfirm: "Ninathibitisha kuwa taarifa zilizo hapo juu ni sahihi kadri ninavyojua.",
    submit: "Tuma malalamiko", needHelp: "Unahitaji msaada na fomu?", helpText: "Omba upigiwe simu, au pata msaada Huduma Centre.",
    requestSupport: "Omba msaada", support: "Msaada", yourName: "Jina lako", contact: "Mawasiliano *",
    channel: "Njia unayopendelea", urgency: "Dharura", topic: "Unahitaji msaada na nini?",
    hudumaText: "Usajili wa kibinafsi katika Huduma Centre", sendRequest: "Tuma ombi",
    ticketCreated: "Ombi la msaada limepokelewa", ticketNumber: "Nambari ya tiketi", responseTime: "Muda wa jibu: ndani ya siku moja ya kazi.",
    done: "Imekamilika", clarification: "Kufafanua", issuesTitle: "Taarifa chache zinahitaji umakini", clarify: "Fafanua", listen: "Sikiliza",
    chatDisclaimer: "Mfano huu hutumia sheria za fomu tu; hakuna AI iliyounganishwa. Hauamuzi kukubalika au mamlaka ya mahakama. Afisa wa rejista lazima akague kila malalamiko.",
    statusTracking: "Kufuatilia hali", statusTitle: "Hali ya malalamiko", track: "Fuatilia", statusDraft: "Rasimu imeundwa",
    statusReceived: "Malalamiko yametumwa", statusRegistry: "Ukaguzi wa afisa wa rejista", statusScreening: "Tayari kwa uchunguzi",
    submitted: "Imetumwa", receiptTitle: "Malalamiko yamepokelewa", receiptText: "Malalamiko yako yamesajiliwa kwa ukaguzi.",
    reference: "Nambari ya rejea", close: "Funga"
  }
};

let language = "en";
const allowedExtensions = ["pdf", "doc", "docx", "jpg", "jpeg", "png", "mp3", "m4a"];

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[language][key]) el.textContent = i18n[language][key];
  });
  document.getElementById("languageLabel").textContent = language === "en" ? "EN" : "SW";
  document.getElementById("languageButton").setAttribute("aria-label", language === "en" ? "Switch to Kiswahili" : "Badilisha kuwa Kiingereza");
  document.querySelectorAll(".language-button span").forEach(el => el.textContent = language === "en" ? "SW" : "EN");
}

document.getElementById("languageButton").addEventListener("click", () => {
  language = language === "en" ? "sw" : "en";
  applyLanguage();
});

function showStep(step) {
  document.querySelectorAll(".step-panel").forEach(p => p.classList.toggle("active", p.dataset.panel === String(step)));
  document.querySelectorAll(".step").forEach(s => {
    const number = Number(s.dataset.step);
    s.classList.toggle("active", number === step);
    s.classList.toggle("done", number < step);
  });
  document.querySelector(".intake").scrollIntoView({ behavior: "smooth", block: "start" });
  if (step === 4) fillReview();
}
document.querySelectorAll("[data-next]").forEach(b => b.addEventListener("click", () => showStep(Number(b.dataset.next))));
document.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", () => showStep(Number(b.dataset.back))));


document.getElementById("toUpload").addEventListener("click", () => showStep(3));

const uploadZone = document.getElementById("uploadZone");
const fileInput = document.getElementById("fileInput");
const audioInput = document.getElementById("audioInput");
document.getElementById("chooseFiles").addEventListener("click", e => { e.stopPropagation(); fileInput.click(); });
document.getElementById("chooseAudio").addEventListener("click", () => audioInput.click());
uploadZone.addEventListener("click", () => fileInput.click());
uploadZone.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") fileInput.click(); });
["dragenter", "dragover"].forEach(name => uploadZone.addEventListener(name, e => { e.preventDefault(); uploadZone.classList.add("dragover"); }));
["dragleave", "drop"].forEach(name => uploadZone.addEventListener(name, e => { e.preventDefault(); uploadZone.classList.remove("dragover"); }));
uploadZone.addEventListener("drop", e => addFiles(e.dataTransfer.files));
fileInput.addEventListener("change", e => addFiles(e.target.files));
audioInput.addEventListener("change", e => addFiles(e.target.files));

let uploadedFiles = [];
function addFiles(files) {
  const messages = [];
  const acceptedFiles = Array.from(files).filter(file => {
    const extension = file.name.split(".").pop().toLowerCase();
    if (file.size === 0) messages.push(i18n[language].emptyFileError);
    else if (!allowedExtensions.includes(extension)) messages.push(i18n[language].unsupportedFileError);
    else if (file.size > 25 * 1024 * 1024) messages.push(i18n[language].oversizedFileError);
    else return true;
    return false;
  });
  if (messages.length) alert([...new Set(messages)].join("\n"));
  uploadedFiles = [...uploadedFiles, ...acceptedFiles].slice(0, 10);
  renderFiles();
}
function renderFiles() {
  const list = document.getElementById("fileList");
  list.innerHTML = "";
  uploadedFiles.forEach(file => {
    const ext = file.name.split(".").pop().toLowerCase();
    const valid = allowedExtensions.includes(ext) && file.size > 0 && file.size <= 25 * 1024 * 1024;
    const li = document.createElement("li");
    li.innerHTML = `<b>${file.name.replace(/[<>]/g, "")}</b><span>${valid ? `${Math.ceil(file.size / 1024)} KB` : "Invalid file"}</span>`;
    list.appendChild(li);
  });
}

const issueMessages = {
  "missing-fullName": ["Please add your full name.", "Tafadhali ongeza jina lako kamili."],
  "missing-phone": ["Please add a phone number where we can safely reach you.", "Tafadhali ongeza nambari ya simu tunayoweza kutumia kukufikia kwa usalama."],
  "invalid-phone": ["Please check the phone number format.", "Tafadhali kagua muundo wa nambari ya simu."],
  "invalid-email": ["Please check the email address format.", "Tafadhali kagua muundo wa anwani ya barua pepe."],
  "missing-channel": ["The submission channel is missing.", "Njia ya kutuma haipo."],
  "missing-safeContact": ["Please choose a safe way to contact you.", "Tafadhali chagua njia salama ya kuwasiliana nawe."],
  "missing-respondentName": ["Please add the advocate, firm, or employee name involved.", "Tafadhali ongeza jina la wakili, kampuni, au mfanyakazi aliyehusika."],
  "missing-description": ["Please describe what happened.", "Tafadhali eleza kilichotokea."],
  "vague-description": ["Could you add a little more detail about what happened?", "Unaweza kuongeza maelezo zaidi kuhusu kilichotokea?"],
  "missing-eventDate": ["Please add the event date or an approximate period.", "Tafadhali ongeza tarehe ya tukio au kipindi cha makadirio."],
  "vague-eventDate": ["Could you give a clearer date or approximate period, such as a month and year?", "Unaweza kutoa tarehe au kipindi kilicho wazi zaidi, kama mwezi na mwaka?"],
  "missing-consent": ["Please review the privacy notice and consent choice.", "Tafadhali kagua taarifa ya faragha na chaguo la ridhaa."],
  "sensitive-credentials": ["Your description may include a password, PIN, or security code. Remove it; never share credentials.", "Maelezo yako yanaweza kuwa na nenosiri, PIN, au msimbo wa usalama. Yaondoe; usishiriki siri za akaunti."],
  "expected-money-evidence": ["This sounds like a money-related complaint. Add a statement, receipt, or correspondence if available. Evidence is not required to continue.", "Haya yanaonekana kuwa malalamiko ya fedha. Ongeza taarifa ya akaunti, risiti, au mawasiliano ikiwa unayo. Ushahidi si sharti la kuendelea."],
  "unsupported-attachment": ["One attachment has a file type that is not supported.", "Kiambatisho kimoja kina aina ya faili isiyotumika."],
  "empty-attachment": ["One attachment is empty. Please choose another copy.", "Kiambatisho kimoja hakina maudhui. Tafadhali chagua nakala nyingine."],
  "oversized-attachment": ["One attachment is larger than the 25 MB limit.", "Kiambatisho kimoja kinazidi kikomo cha MB 25."],
  "urgent-safety": ["A safety concern was detected. This prototype cannot alert a registry officer; seek human help through official ACC channels immediately.", "Tatizo la usalama limegunduliwa. Mfano huu hauwezi kumjulisha afisa wa rejista; tafuta msaada wa mtu kupitia njia rasmi za ACC mara moja."],
  "urgent-court-date": ["A court date may be involved. This prototype cannot alert a registry officer; seek human help through official ACC channels immediately.", "Tarehe ya mahakama inaweza kuhusika. Mfano huu hauwezi kumjulisha afisa wa rejista; tafuta msaada wa mtu kupitia njia rasmi za ACC mara moja."],
  "urgent-limitation": ["A filing deadline may be involved. This prototype cannot alert a registry officer; seek human help through official ACC channels immediately.", "Muda wa mwisho wa kuwasilisha unaweza kuhusika. Mfano huu hauwezi kumjulisha afisa wa rejista; tafuta msaada wa mtu kupitia njia rasmi za ACC mara moja."],
  "urgent-ongoing-loss": ["Ongoing loss may be involved. This prototype cannot alert a registry officer; seek human help through official ACC channels immediately.", "Hasara inayoendelea inaweza kuhusika. Mfano huu hauwezi kumjulisha afisa wa rejista; tafuta msaada wa mtu kupitia njia rasmi za ACC mara moja."]
};

let activeIssues = [];
let currentIssueIndex = 0;

function messageForIssue(issue) {
  const messages = issueMessages[issue.code];
  return messages ? messages[language === "en" ? 0 : 1] : issue.code;
}

function setCheckState(name, state) {
  const row = document.querySelector(`[data-check="${name}"]`);
  row.className = `check-row ${state}`;
  row.querySelector(".check-status").textContent = state === "complete" ? "✓" : state === "failed" ? "!" : "";
}

async function requestIntakeReview() {
  const formData = new FormData(document.getElementById("intakeForm"));
  const complaint = Object.fromEntries(formData.entries());
  complaint.consent = document.querySelector('[name="consent"]').checked;
  const payload = {
    complaint,
    attachments: uploadedFiles.map(file => ({
      extension: file.name.split(".").pop().toLowerCase(),
      size: file.size
    }))
  };
  const endpoint = document.querySelector('meta[name="acc-intake-review-endpoint"]').content.trim();
  if (!endpoint) return reviewIntake(payload);

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(`Intake review failed (${response.status}).`);
  return response.json();
}

function openClarification(issues, urgent) {
  activeIssues = [...issues].sort((a, b) => Number(b.severity === "urgent") - Number(a.severity === "urgent"));
  currentIssueIndex = 0;
  const list = document.getElementById("issueList");
  list.replaceChildren();
  activeIssues.forEach(issue => {
    const item = document.createElement("li");
    item.textContent = messageForIssue(issue);
    if (issue.severity === "urgent") item.classList.add("urgent-issue");
    list.appendChild(item);
  });
  document.getElementById("chatLauncher").hidden = false;
  document.getElementById("chatInput").disabled = false;
  document.getElementById("sendChat").disabled = false;
  document.getElementById("chatInput").value = "";
  document.getElementById("urgentNotice").hidden = !urgent;
  document.getElementById("chatDialog").showModal();
  showCurrentQuestion();
}

function showCurrentQuestion() {
  const input = document.getElementById("chatInput");
  const send = document.getElementById("sendChat");
  if (currentIssueIndex >= activeIssues.length) {
    document.getElementById("botMessage").textContent = i18n[language].clarificationDone;
    input.disabled = true;
    send.textContent = "✓";
    send.setAttribute("aria-label", i18n[language].done);
    return;
  }
  document.getElementById("botMessage").textContent = messageForIssue(activeIssues[currentIssueIndex]);
  input.placeholder = language === "en" ? "Type a clarification" : "Andika ufafanuzi";
  input.disabled = false;
  send.textContent = "→";
  send.setAttribute("aria-label", language === "en" ? "Send answer" : "Tuma jibu");
}

document.getElementById("runChecks").addEventListener("click", async () => {
  const runButton = document.getElementById("runChecks");
  runButton.disabled = true;
  setCheckState("type", "running");
  setCheckState("intake", "");
  const validFiles = uploadedFiles.every(file => {
    const extension = file.name.split(".").pop().toLowerCase();
    return allowedExtensions.includes(extension) && file.size > 0 && file.size <= 25 * 1024 * 1024;
  });
  await new Promise(resolve => setTimeout(resolve, 250));
  setCheckState("type", validFiles ? "complete" : "failed");
  if (!validFiles) {
    runButton.disabled = false;
    return;
  }

  setCheckState("intake", "running");
  try {
    const result = await requestIntakeReview();
    activeIssues = result.issues ?? [];
    setCheckState("intake", activeIssues.length ? "failed" : "complete");
    if (activeIssues.length) {
      openClarification(activeIssues, result.urgent);
    } else {
      document.getElementById("chatLauncher").hidden = true;
      alert(i18n[language].allClear);
      showStep(4);
    }
  } catch (error) {
    console.error(error);
    setCheckState("intake", "failed");
    alert(i18n[language].validationFailed);
  } finally {
    runButton.disabled = false;
  }
});

function fillReview() {
  const data = new FormData(document.getElementById("intakeForm"));
  const summary = document.getElementById("reviewSummary");
  const items = [
    ["Complainant", data.get("fullName") || "Not provided"],
    ["Safe contact", data.get("safeContact") || "Not provided"],
    ["Respondent", data.get("respondentName") || "Not provided"],
    ["Event period", data.get("eventDate") || "Not provided"],
    ["Court / matter", data.get("matterRef") || "Not provided"],
    ["Evidence", `${uploadedFiles.length} file(s)`]
  ];
  summary.innerHTML = items.map(([label, value]) => `<div class="review-item"><span>${label}</span><strong>${String(value).replace(/[<>]/g, "")}</strong></div>`).join("");
}

document.getElementById("submitComplaint").addEventListener("click", () => {
  if (!document.getElementById("finalConfirm").checked) {
    alert(language === "en" ? "Please confirm the information before submitting." : "Tafadhali thibitisha taarifa kabla ya kutuma.");
    return;
  }
  const reference = `ACC-2026-${Math.floor(10000 + Math.random() * 89999)}`;
  document.getElementById("receiptReference").textContent = reference;
  document.getElementById("receiptDialog").showModal();
});

const supportDialog = document.getElementById("supportDialog");
document.getElementById("supportButton").addEventListener("click", () => supportDialog.showModal());
document.getElementById("createTicket").addEventListener("click", e => {
  e.preventDefault();
  const form = document.getElementById("supportForm");
  if (!form.checkValidity()) { form.reportValidity(); return; }
  document.querySelector("#supportForm").style.display = "none";
  document.getElementById("ticketResult").hidden = false;
});
document.getElementById("closeTicket").addEventListener("click", () => {
  supportDialog.close();
  document.querySelector("#supportForm").style.display = "";
  document.getElementById("ticketResult").hidden = true;
});

const chatDialog = document.getElementById("chatDialog");
document.getElementById("chatLauncher").addEventListener("click", () => chatDialog.showModal());
document.getElementById("closeChat").addEventListener("click", () => chatDialog.close());
document.getElementById("sendChat").addEventListener("click", () => {
  if (currentIssueIndex >= activeIssues.length) {
    chatDialog.close();
    showStep(2);
    return;
  }
  const input = document.getElementById("chatInput");
  if (!input.value.trim()) return;
  const issue = activeIssues[currentIssueIndex];
  if (issue.field && issue.code !== "sensitive-credentials") {
    const field = document.getElementById("intakeForm").elements.namedItem(issue.field);
    if (field && field.type !== "checkbox" && field.tagName !== "SELECT") {
      field.value = input.value.trim();
    }
  }
  const item = document.getElementById("issueList").children[currentIssueIndex];
  item.classList.add("answered");
  item.setAttribute("aria-label", `${item.textContent} ${language === "en" ? "response recorded" : "jibu limehifadhiwa"}`);
  currentIssueIndex += 1;
  input.value = "";
  showCurrentQuestion();
});
document.getElementById("speakMessage").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return alert("Text-to-speech is not available in this browser.");
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(document.getElementById("botMessage").textContent);
  utterance.lang = language === "sw" ? "sw-KE" : "en-KE";
  utterance.rate = Number(document.getElementById("speechSpeed").value);
  speechSynthesis.speak(utterance);
});

const statusDialog = document.getElementById("statusDialog");
document.getElementById("statusButton").addEventListener("click", () => statusDialog.showModal());
document.getElementById("closeStatus").addEventListener("click", () => statusDialog.close());
document.getElementById("trackReceipt").addEventListener("click", () => {
  document.getElementById("receiptDialog").close();
  statusDialog.showModal();
});
document.getElementById("receiptDialog").addEventListener("close", () => {});
document.getElementById("closeReceipt").addEventListener("click", () => document.getElementById("receiptDialog").close());
document.getElementById("trackRef").addEventListener("click", () => {
  const ref = document.getElementById("statusRef").value.trim();
  if (!ref) document.getElementById("statusRef").focus();
});

document.getElementById("resumeButton").addEventListener("click", () => showStep(2));
