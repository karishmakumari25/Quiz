const API_URL = "https://www.omdbapi.com/?apikey=101c29ce&s=";

document.addEventListener("DOMContentLoaded", () => {
    loadMovies("india");
});

function loadMovies(search){

    fetch(API_URL + search)
    .then(res => res.text())
    .then(data => {

        let parsedData = new Function("return " + data)();

        let container = document.getElementById("movies");
        container.innerHTML = "";

        if(parsedData.Response === "False"){
            container.innerHTML = "<h2>No Movies Found 😢</h2>";
            return;
        }

        parsedData.Search.forEach(movie => {

            let card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>

                <p>
                    👍 <span>0</span> 
                    👎 <span>0</span>
                </p>

                <button onclick="like(this)">Like</button>
                <button onclick="dislike(this)">Dislike</button>
                <button onclick="removeCard(this)">Delete</button>
            `;

            container.appendChild(card);
        });

    });
}


document.getElementById("search").addEventListener("input", function () {

    let value = this.value;

    if(value){
        loadMovies(value);
    } else {
        loadMovies("india");
    }
});


function like(btn){
    let span = btn.parentElement.querySelectorAll("span")[0];
    span.innerText++;
}

function dislike(btn){
    let span = btn.parentElement.querySelectorAll("span")[1];
    span.innerText++;
}

function removeCard(btn){
    btn.parentElement.remove();
}