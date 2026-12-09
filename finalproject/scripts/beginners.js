import { fetchData } from "./data-service.mjs";

const concepts = await fetchData("data/concepts.json");

console.log(concepts);

const cryptocurrencies = await fetchData("data/cryptocurrencies.json");

console.log(cryptocurrencies);

const conceptsContainer = document.getElementById("concepts-container");
console.log(conceptsContainer);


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



