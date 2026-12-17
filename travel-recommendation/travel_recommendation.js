const input = document.getElementById('searchInput');
const results = document.getElementById('results');

function showMessage(text) {
  results.innerHTML = '';
  const p = document.createElement('p');
  p.textContent = text;
  results.appendChild(p);
}

function findPlaces(data, keyword) {
  if (['beach', 'beaches'].includes(keyword)) return data.beaches;
  if (['temple', 'temples'].includes(keyword)) return data.temples;
  if (['country', 'countries'].includes(keyword)) return data.countries.flatMap(c => c.cities);
  const country = data.countries.find(c => c.name.toLowerCase() === keyword);
  return country ? country.cities : [];
}

function showPlaces(places) {
  results.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'grid';
  places.forEach(place => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${place.imageUrl}" alt="Illustration of ${place.name}">
      <div class="body">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        <a class="button" href="contact.html">Visit</a>
      </div>`;
    grid.appendChild(card);
  });
  results.appendChild(grid);
}

document.getElementById('searchForm').addEventListener('submit', async event => {
  event.preventDefault();
  const keyword = input.value.trim().toLowerCase();
  if (!keyword) return showMessage('Please enter a keyword: beach, temple or country.');
  try {
    const response = await fetch('travel_recommendation_api.json');
    if (!response.ok) throw new Error(response.status);
    const places = findPlaces(await response.json(), keyword);
    if (places.length) showPlaces(places);
    else showMessage('No matches. Try beach, temple, country or Japan.');
  } catch (error) {
    console.error(error);
    showMessage('Could not load recommendations. Please try again.');
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  input.value = '';
  results.innerHTML = '';
});
