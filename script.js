const apiKey = 'TA_CLE_API_TMDB'; // Inscris ta clé TMDB ici
const gallery = document.getElementById('movie-gallery');

// Bascule thème
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Récupérer les films populaires
async function getMovies() {
  const res = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=fr-FR&page=1`);
  const data = await res.json();
  displayMovies(data.results);
}

function displayMovies(movies) {
  gallery.innerHTML = '';
  movies.forEach(movie => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.vote_average}</p>
      <button onclick="alert('Plus d\'infos sur ${movie.title}')">Voir plus</button>
    `;
    gallery.appendChild(card);
  });
}

getMovies();
