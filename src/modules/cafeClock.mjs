export function cafePeriod(hour) {
  if (hour < 5 || hour >= 18) return 'evening';
  return hour < 12 ? 'morning' : 'afternoon';
}

export function startCafeClock(update) {
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = new Date();
    const hour = now.getHours();
    update(cafePeriod(hour));

    // Use local calendar time so overnight daylight-saving changes are included.
    const next = new Date(now);
    next.setHours([5, 12, 18].find(boundary => boundary > hour) ?? 29, 0, 0, 0);
    timer = setTimeout(refresh, next - now);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
  window.addEventListener('pageshow', refresh);
  refresh();
}
