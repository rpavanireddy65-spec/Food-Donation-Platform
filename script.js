const form = document.getElementById("donationForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const donation = {

        name: document.getElementById("name").value,
        food: document.getElementById("food").value,
        quantity: document.getElementById("quantity").value,
        location: document.getElementById("location").value,
        phone: document.getElementById("phone").value,
        expiry: document.getElementById("expiry").value

    };

    try {

        const response = await fetch("/donate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(donation)

        });

        const result = await response.json();

        document.getElementById("message").innerText =
            result.message;

        form.reset();

        loadDonations();

    } catch(error) {

        document.getElementById("message").innerText =
            "Something went wrong. Please try again.";

    }

});


async function loadDonations() {

    const response = await fetch("/donations");

    const donations = await response.json();

    const list = document.getElementById("donationList");

    document.getElementById("totalDonations").innerText =
        donations.length;

    list.innerHTML = "";

    if(donations.length === 0) {

        list.innerHTML = "<p>No food donations available.</p>";

        return;

    }

    donations.forEach(item => {

        const card = document.createElement("div");

        card.className = "donation-card";

        const title = document.createElement("h3");
        title.textContent = item.food;

        const details = document.createElement("p");
        details.textContent =
            `Donor: ${item.name} | Quantity: ${item.quantity} | Location: ${item.location} | Prepared: ${item.expiry}`;

        const claimButton = document.createElement("button");
        claimButton.textContent = "Claim Food";

        claimButton.addEventListener("click", () => {
            claimDonation(item.id);
        });

        card.appendChild(title);
        card.appendChild(details);
        card.appendChild(claimButton);

        list.appendChild(card);

    });

}


async function claimDonation(id) {

    const response = await fetch(`/claim/${id}`, {
        method: "POST"
    });

    const result = await response.json();

    alert(result.message);

    loadDonations();

}


loadDonations();