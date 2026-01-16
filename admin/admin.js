let vehicleDB = JSON.parse(localStorage.getItem("vehicleDB")) || {};

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "admin123") {
        document.querySelector(".container").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        loadVehicles();
    } else {
        document.getElementById("loginMsg").innerHTML = "❌ Invalid credentials";
    }
}

function addVehicle() {
    const vno = document.getElementById("vno").value.toUpperCase();
    vehicleDB[vno] = {
        owner: owner.value,
        type: type.value,
        model: model.value,
        fuel: fuel.value,
        city: city.value
    };

    localStorage.setItem("vehicleDB", JSON.stringify(vehicleDB));
    loadVehicles();
}

function loadVehicles() {
    let list = "";
    for (let v in vehicleDB) {
        list += `
            <p>
                <b>${v}</b> - ${vehicleDB[v].owner}
                <button onclick="deleteVehicle('${v}')">Delete</button>
            </p>
        `;
    }
    document.getElementById("vehicleList").innerHTML = list;
}

function deleteVehicle(vno) {
    delete vehicleDB[vno];
    localStorage.setItem("vehicleDB", JSON.stringify(vehicleDB));
    loadVehicles();
}

