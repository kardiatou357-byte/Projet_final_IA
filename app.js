// Données de films simulées (Mock Data) pour éviter les blocages de clés API
const moviesData = [
    {
        title: "Inception",
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80",
        rating: "8.8",
        year: "2010"
    },
    {
        title: "Interstellar",
        poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&q=80",
        rating: "8.6",
        year: "2014"
    },
    {
        title: "The Dark Knight",
        poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500&q=80",
        rating: "9.0",
        year: "2008"
    },
    {
        title: "Avatar: La Voie de l'Eau",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80",
        rating: "7.6",
        year: "2022"
    },
    {
        title: "Spider-Man: Across the Spider-Verse",
        poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&q=80",
        rating: "8.7",
        year: "2023"
    },
    {
        title: "Dune: Deuxième Partie",
        poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&q=80",
        rating: "8.9",
        year: "2024"
    }
];

const moviesGrid = document.getElementById('movies-grid');
const searchInput = document.getElementById('search-input');

// Fonction pour afficher les films
function displayMovies(movies) {
    moviesGrid.innerHTML = '';
    
    if(movies.length === 0) {
        moviesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">Aucun film trouvé.</p>`;
        return;
    }

    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span class="year">${movie.year}</span>
                    <span class="rating">★ ${movie.rating}</span>
                </div>
            </div>
        `;
        moviesGrid.appendChild(movieCard);
    });
}

// Écouteur d'événement pour la recherche
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredMovies = moviesData.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm)
    );
    displayMovies(filteredMovies);
});

// Affichage initial
displayMovies(moviesData);