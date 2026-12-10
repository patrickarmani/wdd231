import { isFavorite, toggleFavorite } from "./favorites.mjs";

export function showCryptoModal(crypto) {
    const modal = document.getElementById("crypto-modal");

    modal.innerHTML = `
        <button id="close-modal" type="button"
                aria-label="Close dialog">&times;</button>

        <h2 id="modal-title">${crypto.name} (${crypto.symbol})</h2>

        <img src="${crypto.image}"
             alt="${crypto.name} logo"
             width="80"
             height="80">

        <p><strong>Launch date:</strong> ${crypto.launchDate}</p>
        <p><strong>Origin:</strong> ${crypto.origin}</p>
        <p><strong>Category:</strong> ${crypto.category}</p>

        <h3>Description</h3>
        <p>${crypto.description}</p>

        <h3>Applications</h3>
        <ul>
            ${crypto.applications.map(app => `<li>${app}</li>`).join("")}
        </ul>

        <button id="favorite-button" type="button">
            ${isFavorite(crypto.id) ? "Remove from Favorites" : "Save to Favorites"}
        </button>
    `;

    modal.setAttribute("aria-labelledby", "modal-title");

    document.getElementById("close-modal")
        .addEventListener("click", () => {
            modal.close();
        });
    
    const favoriteButton = document.getElementById("favorite-button");

    favoriteButton.addEventListener("click", () => {
        toggleFavorite(crypto.id);

        favoriteButton.textContent = isFavorite(crypto.id)
            ? "Remove from Favorites"
            : "Save to Favorites";
    });

    modal.showModal();
}

