// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):

// Task 1: Variables
const name = "Ishrit";
const city = "Brampton";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)

function ticketLabel(age) {
  if (age <12) {
    return "Child";
  }
  if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));  
// Task 3: Array of places

const places = ["Brampton", "Toronto", "Montreal", "Vancouver", "Calgary"];

show(places.length);
show(places[4]);

for (const place of places) {
  show(place);
}
// Task 4: Array of objects

const menu = [
  {title: "Coffee", category: "Drinks", price: 5},
  {title: "Tea", category: "Drinks", price: 3},
  {title: "Sandwich", category: "Meals", price: 7},
  {title: "Salad", category: "Snacks", price: 6}
]

for (const item of menu) {
  show(`${item.title}, $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)

function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total +item.price;
  }
  return total;
}

show('Total price: $' + totalPrice(menu));