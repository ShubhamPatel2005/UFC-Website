"use strict";

// Find the dropdown, fight rows, and message on the Results page.
const filter = document.querySelector("#weight-filter");
const fights = document.querySelectorAll(".fight-row");
const statusMessage = document.querySelector("#filter-status");
const filterPanel = document.querySelector(".fight-filter");

if (filter && statusMessage && filterPanel && fights.length > 0) {
  function filterFights() {
    const selectedWeight = filter.value;
    let visibleCount = 0;

    // Show matching fights and hide the others without reloading the page.
    fights.forEach(function (fight) {
      const matches = selectedWeight === "all" ||
        fight.dataset.weight === selectedWeight;
      fight.hidden = !matches;
      if (matches) visibleCount++;
    });

    // Announce the result count, including for screen reader users.
    const label = filter.options[filter.selectedIndex].text;
    const fightWord = visibleCount === 1 ? "fight" : "fights";
    statusMessage.textContent = selectedWeight === "all"
      ? `Showing all ${visibleCount} fights.`
      : `Showing ${visibleCount} ${fightWord} in ${label}.`;
  }

  filter.addEventListener("change", filterFights);
  filterFights();
  filterPanel.hidden = false;
}
