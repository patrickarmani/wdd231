const navButton = document.getElementById("nav-button");
const navigation = document.getElementById("navigation");

navButton.addEventListener("click", () => {
    navButton.classList.toggle("open");
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");
    navButton.setAttribute("aria-expanded", isOpen);
    
});