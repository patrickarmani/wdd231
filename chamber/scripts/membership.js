const npModal = document.getElementById("npModal");
const bronzeModal = document.getElementById("bronzeModal");
const silverModal = document.getElementById("silverModal");
const goldModal = document.getElementById("goldModal");
const npLink = document.getElementById("npLink");
const bronzeLink = document.getElementById("bronzeLink");
const silverLink = document.getElementById("silverLink");
const goldLink = document.getElementById("goldLink");
const closeNp = document.getElementById("closeNp");
const closeBronze = document.getElementById("closeBronze");
const closeSilver = document.getElementById("closeSilver");
const closeGold = document.getElementById("closeGold");

npLink.addEventListener("click", (event) => {
    event.preventDefault();
    npModal.showModal();
});
closeNp.addEventListener("click", () => {
    npModal.close();
});

bronzeLink.addEventListener("click", (event) => {
    event.preventDefault();
    bronzeModal.showModal();
});
closeBronze.addEventListener("click", () => {
    bronzeModal.close();
});

silverLink.addEventListener("click", (event) => {
    event.preventDefault();
    silverModal.showModal();
});
closeSilver.addEventListener("click", () => {
    silverModal.close();
});

goldLink.addEventListener("click", (event) => {
    event.preventDefault();
    goldModal.showModal();
});
closeGold.addEventListener("click", () => {
    goldModal.close();
});