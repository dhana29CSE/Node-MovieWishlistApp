const API = "http://localhost:3000/movies";

async function addMovie() {
  const title = document.getElementById("title").value;
  const genre = document.getElementById("genre").value;
  const rating = document.getElementById("rating").value;

  await fetch(API, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ title, genre, rating })
  });

  loadMovies();
}

async function loadMovies() {
  const res = await fetch(API);
  const movies = await res.json();
  displayMovies(movies);
}

function displayMovies(movies) {
  const list = document.getElementById("movieList");
  list.innerHTML = "";

  movies.forEach(movie => {
    list.innerHTML += `
      <div class="card">
        <h2>${movie.title}</h2>
        <div class="badge">🎭 ${movie.genre}</div>
        <div class="badge">⭐ ${movie.rating}</div>

        <div class="actions">
          <button class="favorite" onclick="favorite('${movie._id}')">
            ${movie.favorite ? "Favourite" : "🤍"}
          </button>

          <button class="watch" onclick="toggleWatched('${movie._id}')">
            ${movie.watched ? "✔ Watched" : "👁 Watch"}
          </button>

          <button class="delete" onclick="deleteMovie('${movie._id}')">
            🗑
          </button>
        </div>
      </div>
    `;
  });
}

async function deleteMovie(id) {
  await fetch(API + "/" + id, { method: "DELETE" });
  loadMovies();
}

async function favorite(id) {
  await fetch(API + "/favorite/" + id, { method: "PUT" });
  loadMovies();
}

async function toggleWatched(id) {
  await fetch(API + "/" + id, { method: "PUT" });
  loadMovies();
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

async function searchMovie() {
  const text = document.getElementById("search").value.toLowerCase();

  const res = await fetch(API);
  const movies = await res.json();

  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(text)
  );

  displayMovies(filtered);
}

loadMovies();
