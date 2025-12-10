const watchListPage = document.getElementById('watch-list')

window.addEventListener('DOMContentLoaded', () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    if (watchlist.length !== 0)
        watchListPage.innerHTML = ''
    const html = watchlist.map((movie) => {
        return `
            <div class="film-card" id="film-card" data-imdb-id="${movie.imdbID}">
                <img src="${movie.Poster}" alt="" class="film-img">
                <div class="film-desc">
                    <h3>${movie.Title}</h3>
                    <div class="details">
                        <p class="time">${movie.Time}</p>
                        <p class="genre">${movie.Genre}</p>
                        <button class="btn" id="remove-watch-list"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-minus-icon lucide-circle-minus"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>Remove</button>
                    </div>
                    <p class="desc">${movie.Desc}</p>
                </div>
            </div>
        `
    }).join('')
    watchListPage.innerHTML += html
});

document.addEventListener('click', (e) => {
    if (e.target.id === 'remove-watch-list')
        removeFromWatchList(e)
})

function removeFromWatchList(e) {
    const movieCard = e.target.closest('.film-card')
    const imdbID = movieCard.getAttribute('data-imdb-id')
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    
    watchlist = watchlist.filter((movie) => movie.imdbID !== imdbID)
    
    localStorage.setItem('watchlist', JSON.stringify(watchlist))
    
    movieCard.remove()
}