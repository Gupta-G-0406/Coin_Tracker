const API =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let coinsData = [];

//    FETCH USING .then()

function fetchWithThen() {
  fetch(API)
    .then((response) => response.json())
    .then((data) => {
      coinsData = data;
      renderTable(coinsData);
    })
    .catch((error) => console.error(error));
}

//    FETCH USING async/await

async function fetchWithAsyncAwait() {
  try {
    const response = await fetch(API);
    const data = await response.json();
    coinsData = data;
    renderTable(coinsData);
  } catch (error) {
    console.error(error);
  }
}

fetchWithAsyncAwait();

function renderTable(data) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  data.forEach((coin) => {
    // MAIN DATA ROW
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="profile">
        <img src="${coin.image}">
        <p>${coin.name}</p>
      </td>
      <td>${coin.symbol.toUpperCase()}</td>
      <td>$${coin.current_price}</td>
      <td>$${coin.total_volume.toLocaleString()}</td>
      <td class="${coin.price_change_percentage_24h >= 0 ? "green" : "red"}">
        ${coin.price_change_percentage_24h.toFixed(2)}%
      </td>
      <td>Mkt Cap: $${coin.market_cap.toLocaleString()}</td>
    `;

    // SEPARATOR ROW
    const separator = document.createElement("tr");
    separator.innerHTML = `
      <td colspan="6" class="separator"></td>
    `;

    tbody.appendChild(row);
    tbody.appendChild(separator);
  });
}

document.getElementById("search-input").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = coinsData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(value) ||
      coin.symbol.toLowerCase().includes(value),
  );

  renderTable(filtered);
});

function sortByMarketCap() {
  const sorted = [...coinsData].sort((a, b) => b.market_cap - a.market_cap);
  renderTable(sorted);
}

function sortByPercentage() {
  const sorted = [...coinsData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
  );
  renderTable(sorted);
}
