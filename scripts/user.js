export function createuser(data) {
  let html = '<div class="user-img">';

  for (let i = 0; i < data.length; i++) {
    let item = data[i];
    html += `<img src="${item.src}" alt="${item.alt}">`;
  }

  html += '</div>';

  return html;
}