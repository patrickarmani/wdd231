console.log("Spotlights script loaded");

const featuredMembers = document.querySelector("#featured-members");
async function featureMembers() {
    try {
        const highlights = await fetch("data/members.json");
        const data = await highlights.json();
        const eligibleMembers = data.filter(member => member.membershipLevel >= 2);

        const selectedMembers = [];

        while (selectedMembers.length < 3 && eligibleMembers.length > 0) {
            const randomIndex = Math.floor(Math.random() * eligibleMembers.length);
            const selectedMember = eligibleMembers.splice(randomIndex, 1)[0];
            selectedMembers.push(selectedMember);
        }

        console.log(selectedMembers);

        selectedMembers.forEach(member => {
            const companyName = document.createElement("h3");
            companyName.textContent = member.companyName;
            featuredMembers.appendChild(companyName);
});



    } catch (error) {
        console.error("Error fetching company:", error);
    }
}

featureMembers();

