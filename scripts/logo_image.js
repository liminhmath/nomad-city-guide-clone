export function createLogo(data) {
  let html = '<div class="logo-img">';
  html += '<p class="seen">as seen on</p>';

  for (let i = 0; i < data.length; i++) {
    let item = data[i];
    html += `<img src="${item.src}" alt="${item.alt}">`;
  }

  html += '</div>';
  return html;
}