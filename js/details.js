const container = document.querySelector(".container");
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
async function getBookById(id) {
  try {
    const res = await fetch(`http://localhost:5000/api/books/${id}`);
    if (!res.ok) throw new Error("Kitob topilmadi");
    const result = await res.json();
    const book = result.data;
    if (!book) throw new Error("Kitob topilmadi");
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://picsum.photos/500/300?random=${id}" alt="${book.title}" />
      <div class="card-body">
        <h2>${book.title}</h2>
        <p class="author"><strong>Author:</strong> ${book.author}</p>
        <p><strong>Year:</strong> ${book.year}</p>
        <p><strong>Genre:</strong> ${book.genre}</p>
        <button id="backBtn">⬅ Back to Library</button>
      </div>
    `;
    container.appendChild(card);
    document.getElementById("backBtn").addEventListener("click", () => {
      window.location.href = "index.html";
    });
  } catch (error) {
    container.innerHTML = `<p>${error.message} 😢</p>`;
  }
}
if (id) getBookById(Number(id));
else container.innerHTML = "<p>Kitob topilmadi 😢</p>";
const toggle = document.getElementById('mode-toggle');
const body = document.body;
if (localStorage.getItem('dark-mode') === 'enabled') {
  body.classList.add('dark-mode');
  toggle.checked = true;
}
toggle.addEventListener('change', () => {
  body.classList.toggle('dark-mode');
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('dark-mode', 'enabled');
  } else {
    localStorage.setItem('dark-mode', 'disabled');
  }
});
