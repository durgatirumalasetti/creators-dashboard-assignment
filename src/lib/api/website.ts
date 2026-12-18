import { API_ROUTES } from "@/constants/routes";
import { postJson } from "@/lib/api/client";
import type { SaveWebsiteRequest } from "@/types/website";

export function saveWebsite(request: SaveWebsiteRequest): Promise<void> {
  return postJson<void>(API_ROUTES.website, request);
}
