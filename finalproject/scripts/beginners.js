import { fetchData } from "./data-service.mjs";

const concepts = await fetchData("data/concepts.json");

console.log(concepts);

const cryptocurrencies = await fetchData("data/cryptocurrencies.json");

console.log(cryptocurrencies);

const conceptsContainer = document.getElementById("concepts-container");
console.log(conceptsContainer);

conceptsContainer.textContent = concepts[0].name;




