const vehicleDB = {
    "MH15AB1234": {
        owner: "Rahul Patil",
        type: "Car",
        model: "Maruti Swift",
        fuel: "Petrol",
        city: "Nashik"
    },
    "MH12CD5678": {
        owner: "Amit Deshmukh",
        type: "Bike",
        model: "Honda Shine",
        fuel: "Petrol",
        city: "Pune"
    },
    "MH15EY0325": {
       owner: "yash vadner",
        type: "Bike",
        model: "Honda Shine",
        fuel: "Petrol",
        city: "Pnanw"
    }
};

function checkVehicle() {
    const vehicleNo = document.getElementById("vehicleNumber").value.toUpperCase();
    const result = document.getElementById("result");

    if (vehicleDB[vehicleNo]) {
        const v = vehicleDB[vehicleNo];
        result.innerHTML = `
            <h3>Vehicle Details</h3>
            <p><b>Owner:</b> ${v.owner}</p>
            <p><b>Type:</b> ${v.type}</p>
            <p><b>Model:</b> ${v.model}</p>
            <p><b>Fuel:</b> ${v.fuel}</p>
            <p><b>City:</b> ${v.city}</p>
        `;
    } else {
        result.innerHTML = "<p style='color:red;'>❌ Vehicle not found</p>";
    }
}

