import { fetchData } from "./data-service.mjs";
import { showCryptoModal } from "./modal.js";

const concepts = await fetchData("data/concepts.json");
const cryptocurrencies = await fetchData("data/cryptocurrencies.json");

const conceptsContainer = document.getElementById("concepts-container");
const cryptoContainer = document.getElementById("crypto-container");

// Display concepts

concepts.forEach(concept => {
    conceptsContainer.innerHTML += `
        <article class="concept-card">
            <img src="${concept.image}"
                 alt="${concept.name} illustration"
                 width="400"
                 height="225"
                 loading="lazy">

            <div class="concept-content">
                <h2>${concept.name}</h2>
                <p class="concept-category">${concept.category}</p>
                <p>${concept.description}</p>
                <p><strong>Applications:</strong> ${concept.application}</p>
            </div>
        </article>
    `;
});

// Display cryptocurrencies

cryptocurrencies.forEach(crypto => {
    cryptoContainer.innerHTML += `
        <button class="crypto-card" type="button" data-id="${crypto.id}">
            <img src="${crypto.image}"
                 alt="${crypto.name} logo"
                 width="64"
                 height="64"
                 loading="lazy">

            <span class="crypto-content">
                <span class="crypto-name">${crypto.name}</span>
                <span>${crypto.symbol}</span>
                <span>${crypto.category}</span>
                <span>${crypto.launchDate}</span>
            </span>
        </button>
    `;
});

// Open cryptocurrency modal

document.querySelectorAll(".crypto-card").forEach(card => {
    card.addEventListener("click", () => {
        const id = Number(card.dataset.id);

        const selectedCrypto = cryptocurrencies.find(
            crypto => crypto.id === id
        );

        if (selectedCrypto) {
            showCryptoModal(selectedCrypto);
        }
    });
});