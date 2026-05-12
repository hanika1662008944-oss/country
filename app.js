const searchInput = document.getElementById("searchInput");
const placeholderText = document.getElementById("placeholderText");

searchInput.addEventListener("input", function () {
  const value = searchInput.value.trim();

  if (value.length > 0) {
    placeholderText.textContent =
      `Searching for "${value}"...`;
  } else {
    placeholderText.textContent =
      "Start searching to explore countries.";
  }
});