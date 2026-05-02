
import { musicData } from "./musicData.js";
let message = document.getElementById("greeting");
let cardImg = document.querySelector("#card-image");
let artiste = document.querySelector("#artist");
let searchBtn = document.querySelector("#search-btn");
let musicDisplay = document.querySelector(".music-display");
let search = document.querySelector("#search");

searchBtn.addEventListener("click", searchMusic);
search.addEventListener("keyup", (event) => {
    if (event.key == "Enter") {
        searchMusic();
    }
})
function searchMusic() {

    let cleanSearch = search.value.trim().toLowerCase();


    let searchArtist = musicData.filter(value => value.artist === cleanSearch || value.title === cleanSearch);
    if (searchArtist.length === 0) {
        document.querySelector("#random").style.display = "none";
        document.querySelector(".card").style.display = "none";
        musicDisplay.innerHTML = "DataBase says : Artiste Not Found!!!";
        musicDisplay.style.textAlign = "center";
        artiste.innerHTML = "";
    } else {
        musicDisplay.innerHTML = searchArtist.map(key => `<div class= "music"><p id="artiste" > ${key.title} </p> <p id="artiste" > Streams: ${key.streams.toLocaleString()} </p> <p id="artiste" > Year: ${key.year} </p></div>`).join("");

        document.querySelector("#random").style.display = "none";
        document.querySelector(".card").style.display = "none";
        artiste.innerHTML = `<h2 style = "margin:15px"><+> ${search.value} <+></h2>`;
        search.value = "";

    }

}

let random = Math.floor(Math.random() * musicData.length);

document.querySelector("#card-image").src = musicData[random].image;
document.querySelector("#title").innerHTML = "Title : " + musicData[random].title;
document.querySelector("#by").innerHTML = "By : " + musicData[random].artist;
document.querySelector("#streams").innerHTML = "Streams : " + musicData[random].streams.toLocaleString();
document.querySelector("#year").innerHTML = "Year : " + musicData[random].year;
artiste.innerHTML = `<+>${musicData[random].artist}<+>`;

let list = musicData[random].artist;
let show = musicData.filter(key => key.artist === list);
musicDisplay.innerHTML = show.map(key => `<p> ${key.title} <br><br></p>`).join(" ");

function greet() {
    let date = new Date();
    let hour = date.getHours();
    let text = "";

    if (hour <= 23 && hour <= 8) {
        text = "GOOD MORNING, PLAYER";
    } else if (hour > 8 && hour < 12) {
        text = "GOOD DAY, PLAYER";
    } else if (hour >= 12 && hour < 17) {
        text = "GOOD AFTERNOON, PLAYER";
    } else if (hour >= 17 && hour < 20) {
        text = "GOOD EVENING, PLAYER";
    } else {
        text = "HAVE A NICE REST, PLAYER !!!";
    }

    message.textContent = text;
    hero.appendChild(message);
}

greet();
