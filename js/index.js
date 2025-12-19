import { getAll } from "./data.js";
const container = document.querySelector(".container");
export async function UpdateUi(arr) {
  let cat = arr.slice(0, 12);
  cat.forEach((book, index) => {
    container.innerHTML += `
  <div class="card" onclick="location.href='details.html?id=${book.id}'">
    <img src="https://picsum.photos/300/180?random=${index + 1}" alt="${
      book.title
    }" />
    <div class="card-body">
      <h3>${book.title}</h3>
      <p class="author">${book.author}</p>
      <div class="meta">
        <span>${book.year}</span>
        <span class="genre">${book.genre}</span>
      </div>
    </div>
  </div>
`;
  });
}
UpdateUi(getAll);