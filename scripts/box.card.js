export function createBoxCards(data) {
  let html = "";
  
  data.forEach(item => {
    html += `
      <div class="${item.class}">
        <p class="text-box-card">${item.text}</p>
        <img src="${item.image_src}" alt="${item.image_alt}">
      </div>
    `;
  });

  return html;
}