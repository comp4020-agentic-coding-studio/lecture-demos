import { changeStream } from "#lib/server/stream.ts";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = ({ params, request }) =>
  changeStream(request, Number(params.id));
