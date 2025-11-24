const aURL = "http://localhost:8000/medicines";

document.addEventListener("DOMContentLoaded", () => {
    fetchMedicines();
})

function fetchMedicines() {
    fetch(aURL)
        .then(response => response.json())
        .then(data => {
            displayMedicines(data.medicines);
        })
        .catch(error => {
            console.error("Error fetching medicine: ", error)
        });
}

function displayMedicines(medicines) {
    const fEndCont = document.getElementById("medicine-list");
    fEndCont.innerHTML = ""

    medicines.forEach(med => {
        const mName = med.name || "Medicine Name Not Available";
        const mPrice = Number(med.price);
        if (mPrice == null || isNaN(mPrice)) mPrice = 0;
        
        const card = document.createElement("div")
        card.classList.add("medicine-card");

        card.innerHTML = `
                        <h3>${mName}</h3>
                        <p>Price: $${mPrice.toFixed(2)}</p>
                        `;
        
        fEndCont.appendChild(card);
    });
}

const form = document.getElementById("medicine-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value;

    if (!name) {
        message.textContent = "Please enter a medicine name."
        return;
    }

    const fData = new FormData();
    fData.append("name", name);

    if (price !== "") fData.append("price", price);

    try {
        const response = await fetch("http://localhost:8000/create", {
            method: "POST",
            body: fData
        });

        const result = await response.json();

        if (result.message) {
            message.textContent = result.message;
            message.style.color = "green";
            form.reset();
            fetchMedicines();
        } else {
            message.textContent = result.error;
            message.style.color = "red";
        }
    } catch (err) {
        console.error("Error sending data: ", err);
        message.textContent = "Cannot reach server.";
        message.style.color = "red";
    }
});