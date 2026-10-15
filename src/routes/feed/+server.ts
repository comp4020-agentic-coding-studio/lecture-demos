import { changeStream } from "#lib/server/stream.ts";
import type { RequestHandler } from "./$types";

// every room's changes, for the front page's feed
export const GET: RequestHandler = ({ request }) => changeStream(request, "all");
