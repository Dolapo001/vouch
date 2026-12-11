"use client";

import { useQuery } from "@tanstack/react-query";

import { accord } from "@/lib/accord/api";

export const useHealth = () =>
  useQuery({ queryKey: ["health"], queryFn: accord.health, refetchInterval: 30_000, retry: false });
