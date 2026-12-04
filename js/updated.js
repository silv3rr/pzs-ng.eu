function lastUpdated() {
  const modified = new Date(document.lastModified)
  const formatted = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'long',
  }).format(modified);
  document.getElementById('lastUpdated').innerHTML = formatted
}
window.onload = lastUpdated;
