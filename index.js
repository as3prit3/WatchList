const searchInput = document.getElementById('search-bar')
const searchBtn = document.getElementById('search-btn')
const main = document.querySelector('main')

async function getMovieDetails(movie) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=325d9394&t=${movie.Title}`)
    const data = await res.json()
    const html = `
        <div class="film-card" id="film-card" data-imdb-id="${data.imdbID}">
            <img src="${data.Poster}" onerror="this.src='images/movie-bg.png'" alt="" class="film-img">
            <div class="film-desc">
                <h3>${data.Title} <span>⭐ ${data.imdbRating}</span></h3>
                <div class="details">
                    <p class="time">${data.Runtime}</p>
                    <p class="genre">${data.Genre}</p>
                    <button class="btn" id="add-watch-list"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-plus-icon lucide-circle-plus"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>Watchlist</button>
                </div>
                <p class="desc">${data.Plot}</p>
            </div>
        </div>
    `
    return html
}

document.addEventListener('click', (e) => {
    if (e.target.id === 'add-watch-list')
        addMovieToWatchList(e)
})

async function addMovieToWatchList(e) {  
    const movieCard = e.target.closest('.film-card')
    const movieData = {
      Title: movieCard.querySelector('h3').textContent,
      Poster: movieCard.querySelector('img').src,
      Time: movieCard.querySelector('.time').textContent,
      Genre: movieCard.querySelector('.genre').textContent,
      Desc: movieCard.querySelector('.desc').textContent,
      imdbID: movieCard.getAttribute('data-imdb-id')
    }
    let watchlist = JSON.parse(localStorage.getItem('watchlist')) || []
    if (!watchlist.find(m => m.imdbID === movieData.imdbID)) {
        watchlist.push(movieData);
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
        alert('Added to watchlist!')
    }
}

searchBtn.addEventListener('click', async () => {
    main.innerHTML = ''
    if (searchInput.value) {
        const res = await fetch(`https://www.omdbapi.com/?apikey=325d9394&s=${searchInput.value}`)
        const data = await res.json()
        if (data.Response === 'False')
        {
            main.innerHTML = `<p class="empty-search">Unable to find what you’re looking for. Please try another search.</p>`
        } else {
            const html = await Promise.all(data.Search.map(getMovieDetails))
            main.innerHTML += html.join('')
        }
    } else
        main.innerHTML = `<p class="empty-search">Please enter something to search for</p>`
})
