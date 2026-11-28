const params = new URLSearchParams(window.location.search);

document.getElementById("firstName").textContent = params.get("firstName");

document.getElementById("lastName").textContent = params.get("lastName");

document.getElementById("organizationalTitle").textContent = params.get("organization-title");

document.getElementById("email").textContent = params.get("email");

document.getElementById("mobPhone").textContent = params.get("mobPhone");

document.getElementById("organization").textContent = params.get("businessOrganizationName");

document.getElementById("organization").textContent = params.get("businessOrganizationName");

document.getElementById("description").textContent = params.get("companyDescription");

document.getElementById("timeStamp").textContent = params.get("timeStamp");

