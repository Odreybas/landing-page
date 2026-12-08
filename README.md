# ACC complaint intake prototype

Responsive, bilingual Stage 1 intake UI. The current review is deterministic and rule-based; no AI provider or RAG pipeline is connected. Complaint details are not sent to a model.

## Run locally

Serve this directory over HTTP (ES modules are used):

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173`. Run the validation tests with:

```sh
node --test tests/intake-review.test.mjs
```

The Supabase Edge Function uses Deno. Install the Deno CLI and the recommended VS Code Deno extension to get correct editor type-checking for `supabase/functions`.

## GitHub Pages

The `Deploy GitHub Pages` workflow publishes the static site whenever changes are pushed to `main`. Enable GitHub Pages with **GitHub Actions** as the build and deployment source in the repository settings. The site is a public prototype; do not enter real complaint information.

## Optional Supabase review endpoint

The browser and Supabase Edge Function share `shared/intake-review.mjs`. The endpoint reviews complaint fields and file metadata only; it does not receive file contents, store complaints, scan for malware, or perform duplicate lookup.

1. Install and authenticate the Supabase CLI, then link this project to the intended Supabase project.
2. Set `ALLOWED_ORIGINS` to a comma-separated list of exact HTTPS origins for the deployed site. For local testing, include the origin used by the local web server.
3. Deploy with `supabase functions deploy intake-review`.
4. Put the deployed function URL in the `acc-intake-review-endpoint` meta tag in `index.html`. This URL is public configuration, not a secret.

The endpoint is intentionally public for unauthenticated intake (`verify_jwt = false`) and returns only issue codes, urgency flags, and a receipt timestamp. It does not log or persist the complaint body. Before public use, add abuse controls (rate limiting and CAPTCHA), confirm the data-processing and retention arrangements, and connect an approved human registry workflow.

## Not production-ready

- The browser-only prototype does not upload files or scan them. Do not treat selected files as accepted evidence.
- The receipt, status tracker, support tickets, malware scan, and duplicate lookup are demonstration UI, not connected services.
- The review endpoint does not make legal decisions and is not an AI service.
- RAG could ground future assistance in approved internal guidance (for example, the data dictionary and internal checklist). It still requires a language model. Since external AI processing was not approved, do not send complaint details to a third-party model. A private/self-hosted model and explicit privacy review would be needed before adding generation.
