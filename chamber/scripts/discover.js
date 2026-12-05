import { places } from "../data/places.mjs";
const discoverCards = document.querySelector("#discover-cards");

places.forEach((place) => {

    const card = document.createElement("article");
    const title = document.createElement("h2");
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    const address = document.createElement("address");
    const description = document.createElement("p");
    const button = document.createElement("button");

    img.src = place.image;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    img.loading = "lazy";

    title.textContent = place.name;
    address.textContent = place.address;
    description.textContent = place.description;
    button.textContent = "Learn More";

    card.appendChild(title);
    figure.appendChild(img);
    card.appendChild(figure);
    card.appendChild(address);
    card.appendChild(description);
    card.appendChild(button);
    
    discoverCards.appendChild(card);

});

const visitMessage = document.querySelector("#visit-message");
const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

const millisecondsPerDay = 1000 * 60 * 60 * 24;

if (lastVisit === null) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const daysPassed = Math.floor(
        (currentVisit - Number(lastVisit)) / millisecondsPerDay
    );

    if (daysPassed < 1) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else if (daysPassed === 1) {
        visitMessage.textContent = "You last visited 1 day ago.";
    } else {
        visitMessage.textContent = `You last visited ${daysPassed} days ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);
