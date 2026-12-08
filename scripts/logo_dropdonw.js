export function createLogoDropdown(data) {
  let html = "";

  data.forEach(section => {

    if (section["logo-group"]) {
      html += `
        <div class="header-dropdown-divider">
          <div class="logo-group">${section["logo-group"]}</div>
        </div>
      `;
    }

    for (let i = 0; i < section.items.length; i += 2) {

      html += `<div class="text-group">`;

      let item1 = section.items[i];
      html += `
        <a href="${item1.url}">
          ${item1.icon ? `<img src="${item1.icon}" width="16" style="border-radius:100%; vertical-align: middle;">` : ""}
          ${item1.label}
          ${item1.badge ? `<div class="label">${item1.badge}</div>` : ""}
        </a>
      `;

      if (section.items[i + 1]) {
        let item2 = section.items[i + 1];
        html += `
          <a href="${item2.url}">
            ${item2.icon ? `<img src="${item2.icon}" width="16" style="border-radius:100%; vertical-align: middle;">` : ""}
            ${item2.label}
            ${item2.badge ? `<div class="label">${item2.badge}</div>` : ""}
          </a>
        `;
      }

      html += `</div>`;
    }

  });

  return html;
}

export function openImgDropdown(){
    const logoFilter = document.querySelector('.logo-filter');
    const dropMenu = document.getElementById('drop-menu');

if (logoFilter && dropMenu) {
  logoFilter.addEventListener('click', () => {
    const rect = logoFilter.getBoundingClientRect();
    dropMenu.style.top = (rect.bottom + window.scrollY) + 'px';
    dropMenu.style.left = rect.left + 'px';
    dropMenu.style.display = dropMenu.style.display === 'block' ? 'none' : 'block';
  });

  document.addEventListener('click', (e) => {
    if (!logoFilter.contains(e.target) && !dropMenu.contains(e.target)) {
      dropMenu.style.display = 'none';
    }
  });
}
}