import test from "node:test";
import assert from "node:assert/strict";
import { reviewIntake } from "../shared/intake-review.mjs";

const completeComplaint = {
  fullName: "Amina Wanjiku",
  phone: "+254 712 345 678",
  email: "amina@example.org",
  channel: "Online portal",
  safeContact: "Phone call",
  respondentName: "Example Advocate",
  description: "I paid a deposit in March and have not received the agreed service.",
  eventDate: "March 2025",
  consent: true
};

test("flags missing required details and invalid contact formats", () => {
  const result = reviewIntake({
    complaint: { ...completeComplaint, phone: "call me", email: "not-an-email", respondentName: "" }
  });
  const codes = result.issues.map(issue => issue.code);
  assert.ok(codes.includes("invalid-phone"));
  assert.ok(codes.includes("invalid-email"));
  assert.ok(codes.includes("missing-respondentName"));
});

test("flags vague dates and missing money-related evidence", () => {
  const result = reviewIntake({
    complaint: { ...completeComplaint, eventDate: "sometime last year" },
    attachments: []
  });
  const codes = result.issues.map(issue => issue.code);
  assert.ok(codes.includes("vague-eventDate"));
  assert.ok(codes.includes("expected-money-evidence"));
});

test("flags urgent safety concerns and possible credentials without echoing details", () => {
  const result = reviewIntake({
    complaint: { ...completeComplaint, description: "I feel unsafe. My PIN is 1234." }
  });
  assert.equal(result.urgent, true);
  assert.ok(result.issues.some(issue => issue.code === "urgent-safety"));
  assert.ok(result.issues.some(issue => issue.code === "sensitive-credentials"));
  assert.equal(JSON.stringify(result).includes("1234"), false);
});

test("accepts valid attachment metadata and flags empty or disallowed files", () => {
  const result = reviewIntake({
    complaint: { ...completeComplaint, description: "The advocate did not return my documents." },
    attachments: [
      { extension: "pdf", size: 1024 },
      { extension: "jpg", size: 0 },
      { extension: "exe", size: 1024 }
    ]
  });
  const codes = result.issues.map(issue => issue.code);
  assert.ok(codes.includes("empty-attachment"));
  assert.ok(codes.includes("unsupported-attachment"));
});

test("returns no intake issues for complete details and valid evidence metadata", () => {
  const result = reviewIntake({
    complaint: completeComplaint,
    attachments: [{ extension: "pdf", size: 1024 }]
  });
  assert.deepEqual(result.issues, []);
  assert.equal(result.urgent, false);
  assert.equal(result.humanReviewRequired, true);
});
