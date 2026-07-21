# ProVision — Stanley Black & Decker Support Demo

A responsive Next.js support portal with an embedded IBM watsonx Orchestrate
assistant. The project is configured for standard Git hosting and one-click
Vercel deployment. It can also continue to run on OpenAI Sites.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy with GitHub and Vercel

1. Create an empty GitHub repository.
2. Add it as a second remote and push this repository:

   ```bash
   git remote add github https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
   git push -u github main
   ```

3. In Vercel, choose **Add New → Project**, import that GitHub repository, and
   select **Deploy**. Vercel will detect Next.js automatically; no environment
   variables or build overrides are required for this demo.

Every later push to `main` will trigger a new Vercel production deployment.
Pull requests can receive their own preview URLs.

## Direct Vercel CLI deployment

If you prefer not to connect GitHub, install the Vercel CLI and deploy from the
project directory:

```bash
npx vercel
```

## Hosting targets

- `npm run dev`, `npm run build`, and `npm start` use standard Next.js for
  Vercel or another Node.js host.
- `npm run dev:sites`, `npm run build:sites`, and `npm run start:sites` retain
  the Cloudflare-compatible OpenAI Sites workflow.

## Chatbot configuration

The browser loads the IBM watsonx Orchestrate embed from
`us-south.watson-orchestrate.cloud.ibm.com`. Its orchestration, CRN, and agent
identifiers are currently configured in `app/page.tsx`. These values are
client-visible by design in IBM's embed snippet. Confirm the Watson deployment
allows the final Vercel domain if your IBM tenant enforces an origin allowlist.
