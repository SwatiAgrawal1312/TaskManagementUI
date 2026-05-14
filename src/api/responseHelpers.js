/** Normalize list payloads: plain array (users) or { data: [] } (roles). */
export function bodyList(body) {
  if (body == null) return [];
  if (Array.isArray(body)) return body;
  if (typeof body === "object" && Array.isArray(body.data)) return body.data;
  return [];
}

/** Normalize single-record payloads: plain object or { data: {} }. */
export function bodyRecord(body) {
  if (body == null) return null;
  if (typeof body !== "object") return null;
  if (
    "data" in body &&
    body.data != null &&
    typeof body.data === "object" &&
    !Array.isArray(body.data)
  ) {
    return body.data;
  }
  return body;
}

export function getErrorMessage(error) {
  const d = error?.response?.data;
  if (d && typeof d.message === "string") return d.message;
  if (error?.message) return error.message;
  return "Request failed";
}
