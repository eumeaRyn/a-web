document.getElementById("title-container").querySelector("#profile").addEventListener("click", () => {
  const items = document.querySelectorAll("#item-container > *");
  items.forEach((item) => {
    item.classList.add("hidden");
  });
  document.getElementById("item-container").querySelector("#profile-container").classList.remove("hidden");
});

document.getElementById("title-container").querySelector("#schedule").addEventListener("click", () => {
  const items = document.querySelectorAll("#item-container > *");
  items.forEach((item) => {
    item.classList.add("hidden");
  });
  document.getElementById("item-container").querySelector("#schedule-container").classList.remove("hidden");
});

document.querySelectorAll("#schedule-container > *").forEach((btn) => {
  btn.addEventListener('click', (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.currentTarget.classList.contains("expand-card")) {
      document.querySelectorAll("#schedule-container > *").forEach((item) => {
        if (item !== e.currentTarget) {
          item.querySelector(".expand-content")?.classList.add("hidden");
          item.classList.remove("expanded");
        }
      })
      e.currentTarget.querySelector(".expand-content")?.classList.toggle("hidden");
      e.currentTarget.classList.toggle("expanded");
    }
  })
})
