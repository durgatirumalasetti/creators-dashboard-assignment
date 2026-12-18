import { DAY_IDS, MINUTES_PER_DAY, RULE_OPTIONS, TIMEZONES } from "@/constants/availability";
import { isValidUsername } from "@/lib/username";
import { saveAvailability } from "@/server/availability";
import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { findProfileByOwner } from "@/server/profiles";
import { getSession, ownerKey } from "@/server/session";
import type { AuthSuccessResponse } from "@/types/auth";
import type { Availability, BookingRules, DateOverride, SaveAvailabilityRequest, WeeklyHours } from "@/types/availability";

const TIMEZONE_IDS = new Set<string>(TIMEZONES.map((zone) => zone.id));
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isWeeklyHours(value: unknown): value is WeeklyHours {
  if (!value || typeof value !== "object") return false;
  const weekly = value as Record<string, unknown>;
  return DAY_IDS.every((day) => {
    const schedule = weekly[day] as { enabled?: unknown; blocks?: unknown } | undefined;
    if (!schedule || typeof schedule.enabled !== "boolean" || !Array.isArray(schedule.blocks)) return false;
    // Blocks must be in order, inside the day, and must not overlap.
    let previousEnd = 0;
    return schedule.blocks.every((block: { start?: unknown; end?: unknown }) => {
      const { start, end } = block ?? {};
      if (!Number.isInteger(start) || !Number.isInteger(end)) return false;
      const from = start as number;
      const to = end as number;
      const valid = from >= previousEnd && from < to && to <= MINUTES_PER_DAY;
      previousEnd = to;
      return valid;
    });
  });
}

function isOverrides(value: unknown): value is DateOverride[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item: Partial<DateOverride>) =>
        typeof item?.id === "string" &&
        typeof item.label === "string" &&
        typeof item.startDate === "string" &&
        typeof item.endDate === "string" &&
        ISO_DATE.test(item.startDate) &&
        ISO_DATE.test(item.endDate) &&
        item.startDate <= item.endDate,
    )
  );
}

function isRules(value: unknown): value is BookingRules {
  if (!value || typeof value !== "object") return false;
  const rules = value as Record<string, unknown>;
  return (Object.keys(RULE_OPTIONS) as Array<keyof BookingRules>).every((key) =>
    (RULE_OPTIONS[key] as readonly number[]).includes(rules[key] as number),
  );
}

/** POST /api/availability — saves the signed-in creator's weekly hours, time off and booking rules. */
export async function POST(request: Request) {
  // Only the signed-in creator can change their own availability.
  const session = await getSession();
  const owner = session ? ownerKey(session) : null;
  const profile = session?.profile ?? (owner ? findProfileByOwner(owner) : undefined);
  if (!profile) return errorResponse("UNAUTHORIZED", HTTP_STATUS.unauthorized);

  const body = await readJson<SaveAvailabilityRequest>(request);
  const username = typeof body?.username === "string" ? body.username : "";
  if (username !== profile.username) {
    return errorResponse("UNAUTHORIZED", HTTP_STATUS.unauthorized);
  }

  if (
    !isValidUsername(username) ||
    typeof body?.timezone !== "string" ||
    !TIMEZONE_IDS.has(body.timezone) ||
    !isWeeklyHours(body.weekly) ||
    !isOverrides(body.overrides) ||
    !isRules(body.rules)
  ) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  const availability: Availability = {
    timezone: body.timezone,
    weekly: body.weekly,
    overrides: body.overrides,
    rules: body.rules,
  };
  await saveAvailability(username, availability);
  const payload: AuthSuccessResponse = { ok: true };
  return Response.json(payload);
}
