const searchInput = document.getElementById("search");
const countriesDiv = document.getElementById("countries");
const statusText = document.getElementById("status");

let timer;

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();

  clearTimeout(timer);

  if (!query) {
    countriesDiv.innerHTML = "";
    statusText.textContent = "Start searching to explore countries.";
    return;
  }

  timer = setTimeout(() => {
    fetchCountries(query);
  }, 400);
});

function fetchCountries(query) {
  statusText.textContent = "Loading...";
  statusText.classList.remove("error");

  fetch(`https://restcountries.com/v3.1/name/${query}`)
    .then(res => {
      if (!res.ok) throw new Error("Not found");
      return res.json();
    })
    .then(data => {
      displayCountries(data);
      statusText.textContent = "";
    })
    .catch(() => {
      countriesDiv.innerHTML = "";
      statusText.textContent = "No countries found.";
      statusText.classList.add("error");
    });
}

function displayCountries(countries) {
  countriesDiv.innerHTML = "";

  countries.forEach(country => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${country.flags.svg}" alt="${country.name.common}">
      <div class="card-body">
        <h3>${country.name.common}</h3>
        <p><span>Population:</span> ${country.population.toLocaleString()}</p>
        <p><span>Region:</span> ${country.region}</p>
        <p><span>Capital:</span> ${country.capital?.[0] ?? 'N/A'}</p>
      </div>
    `;

    countriesDiv.appendChild(card);
  });
}
