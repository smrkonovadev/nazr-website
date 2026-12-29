"use client";

import { useEffect } from "react";
import { rememberCampaign } from "@/lib/leadSource";

export function CampaignMemory() {
  useEffect(rememberCampaign, []);
  return null;
}
