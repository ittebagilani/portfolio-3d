"use client";

import { useSyncExternalStore } from "react";
import { getServerTweaks, getTweaks, subscribeTweaks } from "@/lib/tweaks";

export const useTweaks = () => useSyncExternalStore(subscribeTweaks, getTweaks, getServerTweaks);
