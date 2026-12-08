/** Share source requests across views and keep the most recently opened files. */
export function createSourceCache(fetchSource = (url) => fetch(url), capacity = 6) {
  const pending = new Map();
  const recent = new Map();

  return function loadSources(id) {
    const files = recent.get(id);
    if (files) {
      recent.delete(id);
      recent.set(id, files);
      return Promise.resolve(files);
    }
    const existing = pending.get(id);
    if (existing) return existing;

    const request = Promise.resolve()
      .then(() => fetchSource(`./sources/${id}.json`))
      .then((response) => {
        if (!response.ok) throw new Error(`Source request returned ${response.status}`);
        return response.json();
      })
      .then((files) => {
        if (!Array.isArray(files) || !files.length
          || files.some((file) => typeof file?.name !== "string" || typeof file?.content !== "string")) {
          throw new Error("Invalid source files");
        }
        recent.set(id, files);
        if (recent.size > capacity) recent.delete(recent.keys().next().value);
        return files;
      })
      .finally(() => pending.delete(id));
    pending.set(id, request);
    return request;
  };
}

export const loadSources = createSourceCache();
