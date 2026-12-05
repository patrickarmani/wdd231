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


