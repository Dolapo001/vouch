"use client";

import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeftRight, Plus, X } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/loading";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import type { Owner } from "@/features/owner/owner-context";
import { saved, useSaved } from "@/features/owner/saved";
import { AccordError, describeAccordError } from "@/lib/accord/client";
import { formatDateTime, shortKey } from "@/lib/format";

import { checkRoomId, stateInfo } from "../labels";
import { roomQuery, useRooms } from "../use-room";

/** Shows which side is one of the owner's agents. */
export function PartyKey({ k, mine }: { k: string; mine: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span className="font-mono text-xs" title={k}>
        {shortKey(k)}
      </span>
      {mine && <span className="rounded-xs bg-accent-soft px-1.5 text-2xs font-medium text-ink">Your agent</span>}
    </span>
  );
}

export function RoomList({ owner }: { owner: Owner }) {
  const { rooms, agents } = useSaved(owner.publicKey);
  const mine = new Set(agents.map((a) => a.agent));
  const results = useRooms(rooms.map((r) => r.id));
  const client = useQueryClient();
  const { toast } = useToast();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const follow = async (e: FormEvent) => {
    e.preventDefault();
    const id = value.trim();
    const problem = checkRoomId(id) ?? (rooms.some((r) => r.id === id) ? "You're already following that room." : null);
    if (problem) return setError(problem);
    setChecking(true);
    setError(null);
    try {
      // Only keep ids Accord confirms exist.
      await client.fetchQuery(roomQuery(id));
      saved.addRoom(owner.publicKey, id, Date.now());
      setValue("");
      toast({ title: "Following the room", tone: "success" });
    } catch (err) {
      setError(
        err instanceof AccordError && err.code === "not_found"
          ? "Accord has no room with that id."
          : describeAccordError(err),
      );
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={follow}
        noValidate
        className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5 sm:flex-row sm:items-start"
      >
        <Field
          label="Follow a room"
          error={error ?? undefined}
          hint="Paste the room id from your agent. Owners can't list rooms, so the console follows the ones you add."
          className="flex-1"
        >
          <Input
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            autoComplete="off"
            spellCheck={false}
            className="font-mono text-xs"
            placeholder="0fb71238-18a2-41e0-a4dd-6c960c8b60a2"
          />
        </Field>
        <Button type="submit" loading={checking} className="sm:mt-7">
          <Plus aria-hidden />
          Follow
        </Button>
      </form>

      {rooms.length === 0 ? (
        <EmptyState
          variant="page"
          icon={<ArrowLeftRight />}
          title="No rooms followed yet"
          description="When one of your agents opens or joins a room, add its id here to follow its state."
        />
      ) : (
        <Table caption="Rooms you follow">
          <TableHead>
            <TableRow>
              <TableHeader>Room</TableHeader>
              <TableHeader>Buyer</TableHeader>
              <TableHeader>Seller</TableHeader>
              <TableHeader>Agreement</TableHeader>
              <TableHeader>Created</TableHeader>
              <TableHeader align="right">State</TableHeader>
              <TableHeader align="right">
                <span className="sr-only">Actions</span>
              </TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {rooms.map((r, i) => {
              const q = results[i];
              const d = q?.data;
              return (
                <TableRow key={r.id}>
                  <TableCell>
                    <Link
                      href={`/app/deal-rooms/${encodeURIComponent(r.id)}`}
                      className="font-mono text-xs underline decoration-transparent underline-offset-4 hover:decoration-highlight"
                      title={r.id}
                    >
                      {r.id.length > 13 ? `${r.id.slice(0, 8)}…` : r.id}
                    </Link>
                  </TableCell>
                  {d ? (
                    <>
                      <TableCell>
                        <PartyKey k={d.buyer} mine={mine.has(d.buyer)} />
                      </TableCell>
                      <TableCell>
                        <PartyKey k={d.seller} mine={mine.has(d.seller)} />
                      </TableCell>
                      <TableCell className="text-sm whitespace-nowrap text-ink-muted">
                        {d.agreement_hash ? "Signed by both" : `${Object.keys(d.signatures).length} of 2 signed`}
                      </TableCell>
                      <TableCell className="text-xs whitespace-nowrap text-ink-muted">
                        {formatDateTime(d.created_at)}
                      </TableCell>
                      <TableCell align="right">
                        <StatusBadge status={stateInfo[d.state].badge} label={stateInfo[d.state].label} />
                      </TableCell>
                    </>
                  ) : q?.isError ? (
                    <TableCell colSpan={5} className="text-sm text-ink-muted">
                      {describeAccordError(q.error)}{" "}
                      <Button variant="link" size="sm" className="h-auto p-0" onClick={() => q.refetch()}>
                        Try again
                      </Button>
                    </TableCell>
                  ) : (
                    <TableCell colSpan={5}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  )}
                  <TableCell align="right">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Stop following room ${r.id}`}
                      onClick={() => {
                        saved.removeRoom(owner.publicKey, r.id);
                        toast({
                          title: "Stopped following the room",
                          description: "Add the id again to follow it.",
                          tone: "info",
                        });
                      }}
                    >
                      <X />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
