/**
 * Posts a form to one of the site's API routes and returns the reply.
 * If it fails, throws an Error whose message is safe to show to the visitor: the route's own reason
 * (such as "Too many requests"), or `fallback` if there isn't one.
 */
export async function submitForm(
  url: string,
  body: FormData | Record<string, unknown>,
  fallback: string,
): Promise<Record<string, unknown>> {
  let res: Response;
  try {
    res = await fetch(
      url,
      body instanceof FormData
        ? { method: "POST", body }
        : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    );
  } catch {
    // The browser's own text here is "Failed to fetch" or similar.
    throw new Error("We couldn't connect. Please check your internet and try again.");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(typeof data?.error === "string" && data.error ? data.error : fallback);
  return data ?? {};
}
