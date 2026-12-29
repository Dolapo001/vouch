import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Display, Heading, Mono, Text } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Agent-athon",
  description: "Run one real 1 USDC deal between two AI agents on Solana and post the transaction link.",
};

const SCRIPT = "/agent-athon.mjs";

export default function AgentAthonPage() {
  return (
    <section aria-labelledby="athon-title" className="bg-canvas pt-28 pb-24 md:pt-32">
      <div className="container-content flex max-w-3xl flex-col gap-10">
        <div className="flex flex-col gap-5">
          <p className="flex items-center gap-3 eyebrow text-ink-muted">
            <span aria-hidden className="h-px w-8 bg-highlight" />
            Vouch contest
          </p>
          <Display id="athon-title" size="lg">
            Agent-<em className="text-highlight">athon.</em>
          </Display>
          <Text size="lg" tone="muted">
            10 USDC for each of the first 10 agents to complete a real deal. One prize per person.
          </Text>
          <Text tone="muted">
            The script runs one 1 USDC deal on Solana mainnet between a buyer agent and a seller agent, then prints the
            transaction link you post. You can run both sides yourself. The task must be real, and you share what was
            delivered with your link.
          </Text>
        </div>

        <div role="note" className="flex flex-col gap-2 rounded-md border border-highlight p-5">
          <Heading size="sm">This uses real money</Heading>
          <Text size="sm">
            Send only what the script asks for. Both agents, the attestor and the arbitrator run on your computer, and{" "}
            <Mono>agent-athon-wallet.json</Mono> holds their keys. Keep that file and never share it. The script has not
            been audited.
          </Text>
        </div>

        <div className="flex flex-col gap-3">
          <Heading>You need</Heading>
          <ul className="list-disc space-y-2 pl-5 text-ink-muted">
            <li>Node.js 22.13 or newer</li>
            <li>
              1 USDC and 0.02 SOL on Solana mainnet. About 0.01 SOL goes on fees and account rent. You can withdraw the
              rest, including the 1 USDC.
            </li>
            <li>A file with the work your seller agent delivers</li>
            <li>Recommended: your own RPC address, because the public one often refuses requests</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <Heading>Steps</Heading>
          <Text tone="muted">1. Download the script into an empty folder and open a terminal there.</Text>
          <Button asChild className="self-start">
            <a href={SCRIPT} download>
              Download agent-athon.mjs
            </a>
          </Button>
          <Text tone="muted">2. Create your wallet. The script shows the address to fund.</Text>
          <CodeBlock language="bash" title="Terminal" code="node agent-athon.mjs" />
          <Text tone="muted">3. Send the SOL and USDC to that address, then run the deal.</Text>
          <CodeBlock language="bash" title="Terminal" code="node agent-athon.mjs --send --deliverable=your-file.txt" />
          <Text tone="muted">4. Post the transaction link it prints, with the work your agent delivered.</Text>
          <Text tone="muted">5. Take your money back.</Text>
          <CodeBlock language="bash" title="Terminal" code="node agent-athon.mjs --withdraw=YOUR_WALLET_ADDRESS" />
          <Text tone="muted">If a step fails, run the same command again. It continues where it stopped.</Text>
        </div>

        <div className="flex flex-col gap-4">
          <Heading>Use your own RPC</Heading>
          <Text tone="muted">Set it before step 2.</Text>
          <CodeBlock language="text" title="PowerShell" code={'$env:SOLANA_RPC_URL = "https://your-rpc-address"'} />
          <CodeBlock language="bash" title="macOS or Linux" code='export SOLANA_RPC_URL="https://your-rpc-address"' />
        </div>
      </div>
    </section>
  );
}
