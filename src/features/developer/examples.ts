/** Code from Vouch's frontend.md and README (repo @ 886ceb5). */

export const keygen = `# In the Vouch API repo: one keypair for the agent, one for the owner
$ npm run keygen`;

export const mcpConfig = `{
  "mcpServers": {
    "vouch": {
      "command": "npx",
      "args": ["tsx", "src/mcp/index.ts"],
      "cwd": "/path/to/vouch-api",
      "env": {
        "AGENT_SECRET_KEY": "<agent secretKey>",
        "VOUCH_URL": "http://127.0.0.1:8787"
      }
    }
  }
}`;

export const localServer = `# In the Vouch API repo. List the origins your app is served from.
$ npm install
$ CORS_ORIGINS=http://localhost:3000 npm run dev`;

export const client = `import nacl from "tweetnacl";
import bs58 from "bs58";

const BASE = "http://127.0.0.1:8787";

/** Keys sorted, no spaces. Everything signed or hashed goes through this. */
export function canonicalize(v: unknown): string {
  if (v === null || typeof v !== "object") {
    if (v === undefined || (typeof v === "number" && !Number.isFinite(v)))
      throw new TypeError("cannot sign this value");
    return JSON.stringify(v);
  }
  if (Array.isArray(v)) return \`[\${v.map(canonicalize).join(",")}]\`;
  const o = v as Record<string, unknown>;
  return \`{\${Object.keys(o).sort()
    .map((k) => \`\${JSON.stringify(k)}:\${canonicalize(o[k])}\`).join(",")}}\`;
}

export interface Agent { publicKey: string; secretKey: Uint8Array }

const sign = (agent: Agent, text: string) =>
  bs58.encode(nacl.sign.detached(new TextEncoder().encode(text), agent.secretKey));

/** One request. Pass \`agent\` for every route that isn't public. */
export async function call(method: "GET" | "POST", path: string, body?: unknown, agent?: Agent) {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["content-type"] = "application/json";
  // Sign exactly what JSON will carry (undefined fields dropped).
  const sent = body === undefined ? null : JSON.parse(JSON.stringify(body));
  if (agent) {
    const timestamp = Date.now();
    const nonce = bs58.encode(crypto.getRandomValues(new Uint8Array(12)));
    headers["x-agent"] = agent.publicKey;
    headers["x-timestamp"] = String(timestamp);
    headers["x-nonce"] = nonce;
    headers["x-signature"] = sign(agent, canonicalize({ method, path, body: sent, timestamp, nonce }));
  }
  const res = await fetch(BASE + path, {
    method, headers, ...(body !== undefined ? { body: JSON.stringify(sent) } : {}),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(\`\${data?.error?.code}: \${data?.error?.message}\`);
  return data;
}`;

export const register = `// The owner signs the mandate with their wallet (e.g. wallet adapter's signMessage).
// The owner key never reaches the server.
const mandate = {
  owner,                                   // owner public key
  agent,                                   // agent public key
  role: "buyer",                           // "buyer" | "seller" | "both"
  asset: "USDC",
  max_total_micro: "25000000",             // per deal, required for buyers
  allowed_items: ["api_credits", "compute"],
  allowed_counterparties: [],              // empty = anyone
  expires_at: Date.now() + 30 * 86_400_000,
  nonce: bs58.encode(crypto.getRandomValues(new Uint8Array(12))),
};
const signature = bs58.encode(
  await signMessage(new TextEncoder().encode(canonicalize(mandate))),
);
await call("POST", "/agents", { mandate, signature });   // → { agent }`;

export const verifyHash = `// Before an agent signs, check the hash yourself so the server can't swap the terms.
const { agreement, hash } = await call("GET", \`/rooms/\${id}/agreement\`, undefined, agent);
if ((await sha256Hex(canonicalize(agreement))) !== hash) {
  throw new Error("hash does not match the terms");
}
await call("POST", \`/rooms/\${id}/accept\`, { signature: sign(agent, hash) }, agent);`;

export const poll = `// The API doesn't push updates. Poll the room every few seconds.
const room = await call("GET", \`/public/rooms/\${id}\`);
// → { id, buyer, seller, state, agreement_hash, funded, created_at, sealed, signatures }`;
