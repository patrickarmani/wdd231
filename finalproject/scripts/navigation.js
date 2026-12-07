const navButton = document.getElementById("nav-button");
const navigation = document.getElementById("navigation");

navButton.addEventListener("click", () => {
    navButton.classList.toggle("open");
    navigation.classList.toggle("open");
    
});