// Simple Gym Workout Tracker

let workouts = [];

window.onload = function () {
  const today = new Date();
  document.getElementById("date").value = toYMD(today);

  const saved = localStorage.getItem("gymWorkoutsSimple");
  if (saved) {
    workouts = JSON.parse(saved);
  }

  setupForm();
  renderTable();
};

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

function setupForm() {
  const form = document.getElementById("workoutForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const date = document.getElementById("date").value;
    const muscle = document.getElementById("muscle").value;
    const weight = Number(document.getElementById("weight").value);
    const sets = Number(document.getElementById("sets").value);
    const reps = Number(document.getElementById("reps").value);

    const volume = weight * sets * reps;

    const workout = {
      date: date,
      muscle: muscle,
      weight: weight,
      sets: sets,
      reps: reps,
      volume: volume
    };

    workouts.push(workout);
    localStorage.setItem("gymWorkoutsSimple", JSON.stringify(workouts));

    // clear some fields
    document.getElementById("weight").value = "";
    document.getElementById("sets").value = "";
    document.getElementById("reps").value = "";

    renderTable();
  });
}

function renderTable() {
  const tbody = document.getElementById("workoutBody");
  const noDataText = document.getElementById("noDataText");
  const totalVolumeText = document.getElementById("totalVolume");

  tbody.innerHTML = "";

  if (workouts.length === 0) {
    noDataText.style.display = "block";
    totalVolumeText.textContent = "Total Volume: 0";
    return;
  } else {
    noDataText.style.display = "none";
  }

  let totalVolume = 0;

  workouts.forEach(function (w, index) {
    const tr = document.createElement("tr");

    const tdIndex = document.createElement("td");
    const tdDate = document.createElement("td");
    const tdMuscle = document.createElement("td");
    const tdWeight = document.createElement("td");
    const tdSets = document.createElement("td");
    const tdReps = document.createElement("td");
    const tdVolume = document.createElement("td");

    tdIndex.textContent = index + 1;
    tdDate.textContent = w.date;
    tdMuscle.textContent = w.muscle;
    tdWeight.textContent = w.weight;
    tdSets.textContent = w.sets;
    tdReps.textContent = w.reps;
    tdVolume.textContent = w.volume;

    totalVolume += w.volume;

    tr.appendChild(tdIndex);
    tr.appendChild(tdDate);
    tr.appendChild(tdMuscle);
    tr.appendChild(tdWeight);
    tr.appendChild(tdSets);
    tr.appendChild(tdReps);
    tr.appendChild(tdVolume);

    tbody.appendChild(tr);
  });

  totalVolumeText.textContent = "Total Volume: " + totalVolume;
}
