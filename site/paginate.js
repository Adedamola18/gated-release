export function pageSlice(items, page, limit) {
  const start = (page - 1) * limit;
  return items.slice(start, start + limit);
}

export function pageCount(total, limit) {
  return Math.floor(total / limit);
}
