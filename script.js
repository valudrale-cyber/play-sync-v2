
const tracks = [{"title": "Malbec", "artist": "Duki", "mood": "Energetic", "energy": "High", "rights": "One-stop", "usage": "Advertising"}, {"title": "BZRP Music Sessions", "artist": "Bizarrap", "mood": "Dark", "energy": "High", "rights": "One-stop", "usage": "Trailer"}, {"title": "Colocao", "artist": "Nicki Nicole", "mood": "Happy", "energy": "Medium", "rights": "One-stop", "usage": "Social"}];
const list = document.getElementById('trackList');
const search = document.getElementById('searchInput');

function render() {
  const q = search.value.toLowerCase();
  list.innerHTML = '';
  tracks.filter(t =>
    t.title.toLowerCase().includes(q) ||
    t.artist.toLowerCase().includes(q)
  ).forEach(t => {
    const d = document.createElement('div');
    d.className = 'track-card';
    d.innerHTML = `<strong>${t.title}</strong> – ${t.artist}<br/>
      <span class="badge">${t.mood}</span>
      <span class="badge">${t.energy}</span>
      <span class="badge">${t.rights}</span>`;
    list.appendChild(d);
  });
}

search.addEventListener('input', render);
render();
