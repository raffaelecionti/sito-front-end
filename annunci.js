 // annunci.js — popola i piatti consigliati su homepage e lista menu su annunci.html

const dishes = [
  {
    title: "Spaghetti alla Carbonara",
    desc: "Uova, pecorino romano DOP, guanciale croccante.",
    price: "12€",
    img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=800&q=60"
  },
  {
    title: "Risotto ai Funghi",
    desc: "Riso carnaroli, funghi porcini, burro e parmigiano.",
    price: "13€",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60"
  },
  {
    title: "Tagliata di Manzo",
    desc: "Manzo locale, rucola e scaglie di parmigiano.",
    price: "18€",
    img: "https://images.unsplash.com/photo-1569058249057-5d7a9f4b0b53?auto=format&fit=crop&w=800&q=60"
  },
  {
    title: "Tiramisù della Casa",
    desc: "Ricetta della nonna, mascarpone fresco e caffè.",
    price: "6€",
    img: "https://images.unsplash.com/photo-1562440499-64a4f5aa3a7a?auto=format&fit=crop&w=800&q=60"
  },
  {
    title: "Bruschette miste",
    desc: "Pane tostato, pomodoro, basilico e olio extra vergine.",
    price: "8€",
    img: "https://images.unsplash.com/photo-1542444459-db3d3e7c003d?auto=format&fit=crop&w=800&q=60"
  },
  {
    title: "Zuppa di Legumi",
    desc: "Zuppa calda con legumi selezionati e crostini.",
    price: "9€",
    img: "https://images.unsplash.com/photo-1512058564366-c9e3f1c3d3d5?auto=format&fit=crop&w=800&q=60"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Riempie i piatti consigliati in homepage (se esiste)
  const featured = document.getElementById('featured-dishes');
  if (featured) {
    featured.innerHTML = dishes.slice(0,3).map(d => `
      <div class="card">
        <img src="${d.img}" alt="${escapeHtml(d.title)}" />
        <h4>${escapeHtml(d.title)}</h4>
        <p>${escapeHtml(d.desc)}</p>
        <p><strong>${d.price}</strong></p>
      </div>
    `).join('');
  }

  // Riempie la pagina menu (annunci.html) se presente
  const menuList = document.getElementById('menu-list');
  if (menuList) {
    menuList.innerHTML = dishes.map(d => `
      <div class="card">
        <img src="${d.img}" alt="${escapeHtml(d.title)}" />
        <h4>${escapeHtml(d.title)}</h4>
        <p>${escapeHtml(d.desc)}</p>
        <p><strong>${d.price}</strong></p>
      </div>
    `).join('');
  }
});

// semplice escape per evitare contenuti non desiderati
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
