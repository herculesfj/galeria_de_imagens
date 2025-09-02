
const displayedImg = document.querySelector('.displayed-img');
const thumbBar     = document.querySelector('.thumb-bar');
const btn          = document.querySelector('.full-img > button');
const overlay      = document.querySelector('.overlay');


const files = ['pic1.jpg', 'pic2.jpg', 'pic3.jpg', 'pic4.jpg', 'pic5.jpg'];


const alts = {
  'pic1.jpg': 'Hobbiton (Matamata) — O Condado',
  'pic2.jpg': 'Mount Sunday / Edoras — Vale do Rangitata',
  'pic3.jpg': 'Pūtangirua Pinnacles — Caminhos dos Mortos',
  'pic4.jpg': 'Mount Ngauruhoe — Monte da Perdição',
  'pic5.jpg': 'Fiordland — “Misty Mountains”'
};


files.forEach((name) => {
  const img = document.createElement('img');
  img.src = `imagens/${name}`;
  img.alt = alts[name] ?? 'Paisagem da Terra-média';
  img.tabIndex = 0;                       
  img.addEventListener('click', (e) => {  
    displayedImg.src = e.currentTarget.src;
    displayedImg.alt = e.currentTarget.alt;
  });
  img.addEventListener('keydown', (e) => { 
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      img.click();
    }
  });
  thumbBar.appendChild(img);
});


btn.addEventListener('click', () => {
  const isDark = btn.classList.contains('dark');
  if (isDark) {
    btn.classList.replace('dark', 'light');
    btn.textContent = 'Clarear';
    btn.setAttribute('aria-pressed', 'true');
    overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
  } else {
    btn.classList.replace('light', 'dark');
    btn.textContent = 'Escurecer';
    btn.setAttribute('aria-pressed', 'false');
    overlay.style.backgroundColor = 'rgba(0,0,0,0)';
  }
});
