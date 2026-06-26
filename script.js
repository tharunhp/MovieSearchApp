async function searchMovie() {
    const movie = document.getElementById("movieInput").value;
    const result = document.getElementById("result");
    const loading = document.getElementById("loading");

    if (movie === "") {
        alert("Please enter a movie name");
        return;
    }

    loading.innerHTML = "Loading...";
    result.innerHTML = "";

    // Replace this with your own OMDb API key
    const apiKey = "84d8b632";

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${movie}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        loading.innerHTML = "";

        if (data.Response === "False") {
            result.innerHTML = "<p class='error'>Movie not found!</p>";
            return;
        }

        result.innerHTML = `
            <div class="movie">
                <img src="${data.Poster}" alt="Movie Poster">
                <h2>${data.Title}</h2>
                <p><strong>Year:</strong> ${data.Year}</p>
                <p><strong>Genre:</strong> ${data.Genre}</p>
                <p><strong>Director:</strong> ${data.Director}</p>
                <p><strong>Actors:</strong> ${data.Actors}</p>
                <p><strong>IMDb Rating:</strong> ${data.imdbRating}</p>
                <p><strong>Plot:</strong> ${data.Plot}</p>
            </div>
        `;
    } catch (error) {
        loading.innerHTML = "";
        result.innerHTML = "<p class='error'>Something went wrong.</p>";
    }
}