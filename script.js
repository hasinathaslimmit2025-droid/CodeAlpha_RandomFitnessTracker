let totalCalories = 0;

function addActivity() {

  const activity = document.getElementById("activity").value;
  const calories = document.getElementById("calories").value;

  if(activity === "" || calories === "") {
    alert("Please fill all fields");
    return;
  }

  const li = document.createElement("li");
  li.innerText = activity + " - " + calories + " Calories";

  document.getElementById("list").appendChild(li);

  totalCalories += Number(calories);

  document.getElementById("total").innerText = totalCalories;

  document.getElementById("activity").value = "";
  document.getElementById("calories").value = "";
}