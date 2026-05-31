# Security

## API key handling

Captain Coral uses your Anthropic API key directly in the browser. This is intentional for a hackathon demo — it eliminates the need for a backend server, which means zero deployment complexity and nothing to maintain.

**What this means in practice:**

- Your API key lives in your `.env` file locally and in `VITE_ANTHROPIC_API_KEY` in your deployment environment
- It is embedded in the built JavaScript bundle — visible to anyone who can inspect the page source
- For a hackathon demo running locally or on a private URL, this is fine
- For a public-facing production deployment, it is not fine — you'd want to proxy the API call through a server-side function

We document this clearly because hiding it would be worse. If you're extending this for a real product, see `docs/ARCHITECTURE.md` for notes on adding a server-side proxy.

## Reporting vulnerabilities

This is a hackathon project. We're not running a formal bug bounty program. If you find a security issue, open a GitHub issue and label it `security`. We'll treat it seriously.

If it's something you'd prefer to disclose privately before a public issue, reach out via the contact on the GitHub profile.

## Dependencies

We use a small, intentional dependency list. Before each release we run `npm audit` and resolve any high or critical vulnerabilities. You can check the current status yourself:

```bash
npm audit
```
