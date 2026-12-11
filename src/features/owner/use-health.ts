"use client";

import { useQuery } from "@tanstack/react-query";

import { vouch } from "@/lib/vouch/api";

export const useHealth = () =>
  useQuery({ queryKey: ["health"], queryFn: vouch.health, refetchInterval: 30_000, retry: false });
