const params = new URLSearchParams(window.location.search);

const name = params.get("name");
const experience = params.get("experience");
const goal = params.get("goal");

document.getElementById("result-name").textContent = name;
document.getElementById("result-experience").textContent = experience;
document.getElementById("result-goal").textContent = goal;