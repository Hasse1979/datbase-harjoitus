//import database safely
import { megaDatabase } from "./database.js";
document.addEventListener("DOMContentLoaded", () => {
  console.log("PAGE LOADED!");
    document.body.getElementsByClassName("container")
    [0].style.width = "79%";
  const display = document.getElementById("output");
  const btn = document.getElementById("actionButton");
  let index = 0;

  // Button logic
  function showNext() {
    display.textContent = megaDatabase[index][1];
    index++;

    if (index >= megaDatabase.length) {
      index = 0;
    }
  }

  btn.addEventListener("click", showNext); // What function runs when user clicks this element? (btn)

  // Iterate/loop through the database only once
  for (let i = 0; i < megaDatabase.length; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = megaDatabase[i][1];
    display.appendChild(listItem);
  }

  // Auto loop every second
  setInterval(() => {
    showNext();
  }, 1000);
});