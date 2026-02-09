// Route matching logic (e.g. path-to-regexp)
import { match } from "path-to-regexp";

export type MatchResult = { params: Record<string, string> } | false;

export function matchRoute(pattern: string, pathname: string): MatchResult {
  const fn = match(pattern, { decode: decodeURIComponent });
  const result = fn(pathname);
  if (result === false) return false;
  return { params: (result as { params: Record<string, string> }).params };
}
