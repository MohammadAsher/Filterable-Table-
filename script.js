
let cars = [
  { name: "Toyota Corolla", category: "Sedan", type: "Petrol" },
  { name: "Honda Civic", category: "Sedan", type: "Petrol" },
  { name: "Kia Sportage", category: "SUV", type: "Petrol" },
  { name: "Hyundai Tucson", category: "SUV", type: "Hybrid" },
  { name: "Suzuki Alto", category: "Hatchback", type: "Petrol" },
  { name: "Tesla Model 3", category: "Sedan", type: "Electric" }
];

let tableBody = document.getElementById("tableBody");
let searchInput = document.getElementById("searchInput");

for (let i = 0; i < cars.length; i++) {
  let row = "<tr><td>" + cars[i].name + "</td><td>" + cars[i].category + "</td><td>" + cars[i].type + "</td></tr>";
  tableBody.innerHTML += row;
}

searchInput.addEventListener("keyup", function() {
  let value = searchInput.value.toLowerCase();
  tableBody.innerHTML = "";

  for (let i = 0; i < cars.length; i++) {
    if (
      cars[i].name.toLowerCase().includes(value) ||
      cars[i].category.toLowerCase().includes(value) ||
      cars[i].type.toLowerCase().includes(value)
    ) {
      let row = "<tr><td>" + cars[i].name + "</td><td>" + cars[i].category + "</td><td>" + cars[i].type + "</td></tr>";
      tableBody.innerHTML += row;
    }
  }
});
