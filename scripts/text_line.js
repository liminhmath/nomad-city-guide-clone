export function createText(data) {
  let html = "";

  for (let i = 0; i < data.length; i++) {
    let item = data[i];

    html += `
      <div class="text-line">
        ${item.emoji}<a href="${item.url}">${item.link_text}</a>${item.normal_text}
      </div>
    `;
  }

  return html;
}