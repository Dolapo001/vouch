"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import type { Owner } from "@/features/owner/owner-context";
import { isLocalAccord } from "@/lib/accord/config";
import type { Mandate } from "@/lib/accord/schemas";

import { emptyMandateForm, mandateFormSchema, toFormValues, type MandateFormValues } from "../schemas";
import { useAgentActions } from "../use-agent-actions";

/**
 * Sign a mandate for an agent. With `existing`, the same agent is
 * registered again with new limits, which replaces its mandate.
 */
export function MandateDialog({
  owner,
  open,
  onOpenChange,
  existing,
  onDone,
}: {
  owner: Owner;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  existing?: Mandate;
  onDone?: (agent: string) => void;
}) {
  const { register: registerAgent } = useAgentActions(owner);
  const defaults = existing ? toFormValues(existing) : emptyMandateForm;
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MandateFormValues>({ resolver: zodResolver(mandateFormSchema), defaultValues: defaults });
  const role = useWatch({ control, name: "role" });
  const busy = registerAgent.isPending;

  useEffect(() => {
    if (open) reset(existing ? toFormValues(existing) : emptyMandateForm);
  }, [open, existing, reset]);

  const close = (o: boolean) => {
    if (!busy) onOpenChange(o);
  };

  const onSubmit = (values: MandateFormValues) =>
    registerAgent.mutate(
      { values, replacing: Boolean(existing) },
      {
        onSuccess: ({ agent }) => {
          onOpenChange(false);
          onDone?.(agent);
        },
      },
    );

  return (
    <Modal
      open={open}
      onOpenChange={close}
      dismissible={!busy}
      material="glass"
      size="lg"
      title={existing ? "Sign new limits" : "Register an agent"}
      description={
        existing
          ? "Your wallet signs a new mandate for this agent. It replaces the current one."
          : "Your wallet signs a mandate: the limits this agent may act within. Accord enforces them on every deal."
      }
      footer={
        <>
          <Button variant="outline" onClick={() => close(false)} disabled={busy}>
            Cancel
          </Button>
          <Button type="submit" form="mandate-form" loading={busy}>
            {busy ? "Waiting for signature…" : "Sign and register"}
          </Button>
        </>
      }
    >
      <form id="mandate-form" onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        <Field
          label="Agent public key"
          required
          error={errors.agent?.message}
          hint={
            existing
              ? undefined
              : "From the agent's own setup, for example `npm run keygen` in the Accord repo. Never paste a private key."
          }
        >
          <Input
            autoComplete="off"
            spellCheck={false}
            className="font-mono text-xs"
            readOnly={Boolean(existing)}
            {...register("agent")}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="The agent may" required>
            <Controller
              control={control}
              name="role"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  options={[
                    { value: "buyer", label: "Buy" },
                    { value: "seller", label: "Sell" },
                    { value: "both", label: "Buy and sell" },
                  ]}
                />
              )}
            />
          </Field>
          <Field label="Mandate lasts" required hint="Counted from when you sign.">
            <Controller
              control={control}
              name="days"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  options={[
                    { value: "7", label: "7 days" },
                    { value: "30", label: "30 days" },
                    { value: "90", label: "90 days" },
                    { value: "365", label: "1 year" },
                  ]}
                />
              )}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {role !== "seller" && (
            <Field
              label="Maximum per deal (USDC)"
              required
              error={errors.maxTotal?.message}
              hint={isLocalAccord ? "When buying." : "When buying. The hosted server also caps every deal."}
            >
              <Input inputMode="decimal" autoComplete="off" placeholder="25" {...register("maxTotal")} />
            </Field>
          )}
          {role !== "buyer" && (
            <Field label="Minimum per deal (USDC)" error={errors.minTotal?.message} hint="When selling. Optional.">
              <Input inputMode="decimal" autoComplete="off" {...register("minTotal")} />
            </Field>
          )}
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium text-ink">What it may trade</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Checkbox label="API credits" {...register("apiCredits")} />
            <Checkbox label="Compute" {...register("compute")} />
          </div>
          {errors.compute && (
            <p role="alert" className="text-xs font-medium text-action">
              {errors.compute.message}
            </p>
          )}
        </fieldset>

        <Field
          label="Allowed counterparties"
          error={errors.counterparties?.message}
          hint="Agent public keys, one per line. Leave empty to allow anyone."
        >
          <Textarea rows={3} spellCheck={false} className="font-mono text-xs" {...register("counterparties")} />
        </Field>

        <p className="text-xs text-ink-subtle">
          The mandate, including these limits and your owner key, is stored by the Accord server. It isn&apos;t private.
        </p>
      </form>
    </Modal>
  );
}
