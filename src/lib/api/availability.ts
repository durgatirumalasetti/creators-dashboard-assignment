import { API_ROUTES } from "@/constants/routes";
import { postJson } from "@/lib/api/client";
import type { SaveAvailabilityRequest } from "@/types/availability";

export function saveAvailability(
  request: SaveAvailabilityRequest,
): Promise<void> {
  return postJson<void>(API_ROUTES.availability, request);
}
