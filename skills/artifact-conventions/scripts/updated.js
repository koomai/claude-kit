document.querySelectorAll('[data-updated]').forEach(el => {
  const at = new Date(el.dataset.updated);
  if (Number.isNaN(at.getTime())) return;
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: true,
      day: 'numeric', month: 'short', year: 'numeric', timeZoneName: 'short',
    }).formatToParts(at).map(part => [part.type, part.value]),
  );
  const period = (parts.dayPeriod || '').replace(/\./g, '').toLowerCase();
  const zone = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' })
    .formatToParts(at).find(part => part.type === 'timeZoneName')?.value ?? parts.timeZoneName;
  el.textContent = `Last updated at ${parts.hour}:${parts.minute}${period} ${parts.day} ${parts.month} ${parts.year} ${zone}`;
  el.title = at.toISOString();
});
