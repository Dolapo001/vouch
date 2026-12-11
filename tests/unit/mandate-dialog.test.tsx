import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import bs58 from "bs58";
import nacl from "tweetnacl";
import { describe, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/ui/toast";
import { MandateDialog } from "@/features/agents/components/mandate-dialog";
import type { Owner } from "@/features/owner/owner-context";
import { canonicalize } from "@/lib/accord/canonical";

import { keypair, mockFetch, verify } from "./helpers";

const ownerKey = keypair();
const owner: Owner = {
  publicKey: ownerKey.publicKey,
  source: "test",
  label: "Local test key",
  sign: async (m) => nacl.sign.detached(m, ownerKey.secretKey),
};

function setup(onDone = vi.fn()) {
  const qc = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  render(
    <QueryClientProvider client={qc}>
      <ToastProvider>
        <MandateDialog owner={owner} open onOpenChange={() => {}} onDone={onDone} />
      </ToastProvider>
    </QueryClientProvider>,
  );
  return { user: userEvent.setup(), onDone };
}

const storageKey = `vouch:accord:http://127.0.0.1:8787:${ownerKey.publicKey}`;

describe("Register an agent", () => {
  it("signs the mandate, sends it, and saves the agent only after Accord accepts", async () => {
    const agent = keypair().publicKey;
    const { calls } = mockFetch({ status: 201, body: { agent } });
    const { user, onDone } = setup();

    await user.type(screen.getByLabelText(/agent public key/i), agent);
    await user.type(screen.getByLabelText(/maximum per deal/i), "12.5");
    await user.click(screen.getByRole("button", { name: /sign and register/i }));

    await waitFor(() => expect(onDone).toHaveBeenCalledWith(agent));
    const sent = JSON.parse(String(calls[0].init.body));
    expect(sent.mandate).toMatchObject({ agent, owner: owner.publicKey, role: "buyer", max_total_micro: "12500000" });
    expect(verify(canonicalize(sent.mandate), sent.signature, owner.publicKey)).toBe(true);
    expect(JSON.parse(localStorage.getItem(storageKey)!).agents[0].agent).toBe(agent);
  });

  it("sends nothing when the form is invalid", async () => {
    const { calls } = mockFetch({ status: 201, body: {} });
    const { user } = setup();

    await user.type(screen.getByLabelText(/agent public key/i), bs58.encode(ownerKey.secretKey));
    await user.click(screen.getByRole("button", { name: /sign and register/i }));

    expect(await screen.findByText(/that's a private key/i)).toBeInTheDocument();
    expect(screen.getByText(/needs a maximum per deal/i)).toBeInTheDocument();
    expect(calls).toHaveLength(0);
  });

  it("saves nothing and explains when Accord refuses", async () => {
    const agent = keypair().publicKey;
    mockFetch({
      status: 403,
      body: { error: { code: "forbidden", message: "agent was revoked and cannot be re-registered" } },
    });
    const { user, onDone } = setup();

    await user.type(screen.getByLabelText(/agent public key/i), agent);
    await user.type(screen.getByLabelText(/maximum per deal/i), "5");
    await user.click(screen.getByRole("button", { name: /sign and register/i }));

    expect(await screen.findByText(/cannot be re-registered/i)).toBeInTheDocument();
    expect(onDone).not.toHaveBeenCalled();
    expect(localStorage.getItem(storageKey)).toBeNull();
  });
});
