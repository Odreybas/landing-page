const MAX_FILE_BYTES = 25 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(["pdf", "doc", "docx", "jpg", "jpeg", "png", "mp3", "m4a"]);

const valueOf = (value, maxLength = 5000) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export function reviewIntake(payload = {}) {
  const complaint = payload.complaint && typeof payload.complaint === "object"
    ? payload.complaint
    : {};
  const attachments = Array.isArray(payload.attachments) ? payload.attachments : [];
  const issues = [];

  const addIssue = (code, field = null, severity = "needs-attention") => {
    issues.push({ code, field, severity });
  };

  if (!valueOf(complaint.fullName, 200)) addIssue("missing-fullName", "fullName");
  if (!valueOf(complaint.phone, 40)) {
    addIssue("missing-phone", "phone");
  } else if (!/^\+?[0-9][0-9\s()-]{6,19}$/.test(valueOf(complaint.phone, 40))) {
    addIssue("invalid-phone", "phone");
  }
  if (valueOf(complaint.email, 254) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valueOf(complaint.email, 254))) {
    addIssue("invalid-email", "email");
  }
  if (!valueOf(complaint.channel, 40)) addIssue("missing-channel");
  if (!valueOf(complaint.safeContact, 40)) addIssue("missing-safeContact", "safeContact");
  if (!valueOf(complaint.respondentName, 300)) addIssue("missing-respondentName", "respondentName");

  const description = valueOf(complaint.description, 10000);
  if (!description) {
    addIssue("missing-description", "description");
  } else if (
    description.length < 20 ||
    /\b(something happened|not sure|nothing much|bad service|some issue)\b/i.test(description)
  ) {
    addIssue("vague-description", "description");
  }

  const eventDate = valueOf(complaint.eventDate, 200);
  if (!eventDate) {
    addIssue("missing-eventDate", "eventDate");
  } else if (
    /\b(sometime|some time|last year|a while ago|recently|not sure|unknown|long ago)\b/i.test(eventDate)
  ) {
    addIssue("vague-eventDate", "eventDate");
  }
  if (!complaint.consent) addIssue("missing-consent", "consent");

  if (/\b(password|passcode|pin|one[- ]time password|otp|cvv|security code)\b/i.test(description)) {
    addIssue("sensitive-credentials", "description", "urgent");
  }

  if (/\b(unsafe|threat(?:ened)?|in danger|physical harm|personal safety)\b/i.test(description)) {
    addIssue("urgent-safety", "description", "urgent");
  }
  if (/\b(court date|hearing date|court hearing)\b/i.test(description)) {
    addIssue("urgent-court-date", "description", "urgent");
  }
  if (/\b(limitation period|limitation date|filing deadline|deadline to file)\b/i.test(description)) {
    addIssue("urgent-limitation", "description", "urgent");
  }
  if (/\b(ongoing loss|continuing loss|still losing|money continues to|continuing harm)\b/i.test(description)) {
    addIssue("urgent-ongoing-loss", "description", "urgent");
  }

  const moneyRelated = /\b(money|payment|paid|mpesa|m-pesa|bank|funds|amount|refund|salary|fee)\b/i.test(description);
  if (moneyRelated && attachments.length === 0) addIssue("expected-money-evidence", null, "needs-attention");

  for (const attachment of attachments) {
    const extension = typeof attachment?.extension === "string"
      ? attachment.extension.toLowerCase().replace(/^\./, "")
      : "";
    const size = Number(attachment?.size);
    if (!ALLOWED_EXTENSIONS.has(extension)) addIssue("unsupported-attachment");
    else if (!Number.isFinite(size) || size <= 0) addIssue("empty-attachment");
    else if (size > MAX_FILE_BYTES) addIssue("oversized-attachment");
  }

  return {
    issues,
    urgent: issues.some(issue => issue.severity === "urgent"),
    humanReviewRequired: true
  };
}
