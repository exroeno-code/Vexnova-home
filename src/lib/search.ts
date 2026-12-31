export function normalizeSearchText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function searchTokens(query: string) {
  return [...new Set(normalizeSearchText(query).split(/\s+/).filter(Boolean))];
}

export function matchesSearchTokens(searchText: string, tokens: string[]) {
  return tokens.every((token) => searchText.includes(token));
}
