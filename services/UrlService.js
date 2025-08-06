const STORAGE_KEY = 'shortUrls';

function getUrls() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveUrls(urls) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
}

export function addUrl(entry) {
  const urls = getUrls();
  urls.push(entry);
  saveUrls(urls);
}

export function findUrlByShortcode(code) {
  return getUrls().find((u) => u.shortcode === code);
}

export function addClick(code, clickInfo) {
  const urls = getUrls();
  const url = urls.find((u) => u.shortcode === code);
  if (url) {
    url.clicks = url.clicks || [];
    url.clicks.push(clickInfo);
    saveUrls(urls);
  }
}

export function getAllUrls() {
  return getUrls();
}
