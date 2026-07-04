const US_ZONES = [
  { label: "Eastern", tz: "America/New_York", abbr: "ET" },
  { label: "Central", tz: "America/Chicago", abbr: "CT" },
  { label: "Mountain", tz: "America/Denver", abbr: "MT" },
  { label: "Pacific", tz: "America/Los_Angeles", abbr: "PT" },
];

const CHENNAI_TZ = "Asia/Kolkata";

function formatTime(date, timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

function formatDate(date, timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatShortTime(date, timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function getTimezoneAbbr(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "short",
  }).formatToParts(date);
  return parts.find((p) => p.type === "timeZoneName")?.value ?? "";
}

function renderClocks() {
  const now = new Date();
  const easternTz = US_ZONES[0].tz;

  const usZonesHtml = US_ZONES.map(
    (zone) => `
      <div class="us-zone">
        <span class="us-zone__label">${zone.label} (${zone.abbr})</span>
        <span class="us-zone__time">${formatShortTime(now, zone.tz)}</span>
      </div>`
  ).join("");

  document.getElementById("clocks").innerHTML = `
    <article class="clock-card clock-card--us">
      <div class="clock-card__header">
        <span class="clock-card__flag" aria-hidden="true">🇺🇸</span>
        <div class="clock-card__meta">
          <div class="clock-card__city">United States</div>
          <div class="clock-card__zone">Eastern Time · ${getTimezoneAbbr(now, easternTz)}</div>
        </div>
      </div>
      <div class="clock-card__time" id="us-main-time">${formatTime(now, easternTz)}</div>
      <div class="clock-card__date" id="us-date">${formatDate(now, easternTz)}</div>
      <div class="us-zones" id="us-zones">${usZonesHtml}</div>
    </article>

    <article class="clock-card clock-card--chennai">
      <div class="clock-card__header">
        <span class="clock-card__flag" aria-hidden="true">🇮🇳</span>
        <div class="clock-card__meta">
          <div class="clock-card__city">Chennai</div>
          <div class="clock-card__zone">India Standard Time · ${getTimezoneAbbr(now, CHENNAI_TZ)}</div>
        </div>
      </div>
      <div class="clock-card__time" id="chennai-time">${formatTime(now, CHENNAI_TZ)}</div>
      <div class="clock-card__date" id="chennai-date">${formatDate(now, CHENNAI_TZ)}</div>
    </article>
  `;
}

function updateTimes() {
  const now = new Date();
  const easternTz = US_ZONES[0].tz;

  const usMain = document.getElementById("us-main-time");
  const usDate = document.getElementById("us-date");
  const chennaiTime = document.getElementById("chennai-time");
  const chennaiDate = document.getElementById("chennai-date");
  const usZones = document.getElementById("us-zones");

  if (!usMain) {
    renderClocks();
    return;
  }

  usMain.textContent = formatTime(now, easternTz);
  usDate.textContent = formatDate(now, easternTz);
  chennaiTime.textContent = formatTime(now, CHENNAI_TZ);
  chennaiDate.textContent = formatDate(now, CHENNAI_TZ);

  usZones.innerHTML = US_ZONES.map(
    (zone) => `
      <div class="us-zone">
        <span class="us-zone__label">${zone.label} (${zone.abbr})</span>
        <span class="us-zone__time">${formatShortTime(now, zone.tz)}</span>
      </div>`
  ).join("");
}

renderClocks();
setInterval(updateTimes, 1000);
