import { createuser } from "../scripts/user.js"
import { createText } from "./text_line.js";
import { createLogo } from "./logo_image.js"
import { createBoxCards } from "./box.card.js";
import { createLogoDropdown, openImgDropdown } from "./logo_dropdonw.js";
import { createSidebar, openFilter } from "./box_filter.js";
import { createSearchDropdown, opensearch } from "./box_search.js";
import { createBtn_select } from "./btn_select.js";
import { createNomadScoreSelector } from "./btn_nomad_score.js";
import { createBlockCard } from "./block_card.js";

document.addEventListener("DOMContentLoaded", async () => {

  const [
    user_data,
    text_data,
    logo_data,
    box_card_data,
    logo_dropdown_data,
    filter_data,
    search_data,
    btn_select_data,
    btn_nomad_data,
    block_card_data
  ] = await Promise.all([
    fetch("../data/user.json").then(r => r.json()),
    fetch("../data/text_line.json").then(r => r.json()),
    fetch("../data/logo_images.json").then(r => r.json()),
    fetch("../data/box_card.json").then(r => r.json()),
    fetch("../data/logo_dropdonw.json").then(r => r.json()),
    fetch("../data/box_filter.json").then(r => r.json()),
    fetch("../data/box_search.json").then(r => r.json()),
    fetch("../data/btn_select.json").then(r => r.json()),
    fetch("../data/btn_nomad_score.json").then(r => r.json()),
    fetch("../data/block_card.json").then(r => r.json()),
  ]);

  document.getElementById("user").innerHTML                  = createuser(user_data.user_images);
  document.getElementById("text_line").innerHTML             = createText(text_data.Text);
  document.getElementById("logo_img").innerHTML              = createLogo(logo_data.Logo_image);
  document.getElementById("box_card").innerHTML              = createBoxCards(box_card_data.Box_Cards);
  document.getElementById("drop-menu").innerHTML             = createLogoDropdown(logo_dropdown_data.Logo_dropdonw.dropdonw);
  document.getElementById("nl-filter-sidebar").innerHTML     = createSidebar(filter_data.Sidebar_Filters.sections);
  document.getElementById("search-dropdown_grid").innerHTML  = createSearchDropdown(search_data.Search_Dropdown);
  document.getElementById("btn_select").innerHTML            = createBtn_select(btn_select_data);
  document.getElementById("nomad_score").innerHTML           = createNomadScoreSelector(btn_nomad_data);
  document.getElementById("block_card").innerHTML            = createBlockCard(block_card_data);

  openImgDropdown();
  openFilter();
  opensearch();

});

// Privacy Popup
document.querySelectorAll('.avatar-wrapper').forEach(wrapper => {
  const popup = wrapper.querySelector('.privacy-popup');
  if (!popup) return;

  wrapper.addEventListener('mouseenter', () => {
    const rect  = wrapper.getBoundingClientRect();
    const popupW = 220;
    const left  = Math.max(8, Math.min(rect.left + rect.width / 2 - popupW / 2, window.innerWidth - popupW - 8));
    popup.style.left    = left + 'px';
    popup.style.top     = (rect.bottom + 10) + 'px';
    popup.style.display = 'block';
  });

  wrapper.addEventListener('mouseleave', () => {
    popup.style.display = 'none';
  });
});

// Popup
const pop_up_bg = document.getElementById("popup-bg");
const pop_up_ad = document.getElementById("popup-box");
const x_symbol  = document.getElementById("close-btn");
const input_big = document.getElementById("mobile-input");

pop_up_bg?.addEventListener("click", () => {
  pop_up_bg.style.display = "none";
  if (pop_up_ad)  pop_up_ad.style.display  = "none";
  if (input_big)  input_big.style.display  = "none";
});

x_symbol?.addEventListener("click", (e) => {
  e.stopPropagation();
  if (pop_up_bg)  pop_up_bg.style.display  = "none";
  if (pop_up_ad)  pop_up_ad.style.display  = "none";
  if (input_big)  input_big.style.display  = "none";
});

// Tooltip
const tooltip = document.getElementById('tooltips');

if (tooltip) {
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-tip]');
    if (!target) return;
    tooltip.textContent = target.getAttribute('data-tip') || '';
    tooltip.classList.add('visible');
    const rect = target.getBoundingClientRect();
    const left = Math.max(8, rect.left + rect.width / 2 - tooltip.offsetWidth / 2);
    tooltip.style.left = left + 'px';
    tooltip.style.top  = (rect.bottom + 10) + 'px';
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest('[data-tip]');
    if (!target) return;
    if (e.relatedTarget instanceof Element && target.contains(e.relatedTarget)) return;
    tooltip.classList.remove('visible');
  });
}

// Compare Button
const compareBtn    = document.getElementById('compare-btn');
const compareBanner = document.createElement('div');

compareBanner.style.cssText = `
  display: none; position: fixed; bottom: 0; left: 0; right: 0;
  background: #ff4742; color: white; text-align: center;
  padding: 18px; font-size: 16px; font-weight: 700; z-index: 99999;
`;
compareBanner.textContent = 'Click first city to compare';
document.body.appendChild(compareBanner);

compareBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isActive = compareBtn.classList.toggle('compare-active');
  if (isActive) {
    compareBtn.textContent        = 'Exit compare';
    compareBtn.style.background   = '#ff4742';
    compareBtn.style.color        = 'white';
    compareBtn.style.border       = 'none';
    compareBtn.style.borderRadius = '10px';
    compareBanner.style.display   = 'block';
  } else {
    compareBtn.textContent        = 'Compare';
    compareBtn.style.background   = '';
    compareBtn.style.color        = '';
    compareBtn.style.border       = '';
    compareBtn.style.borderRadius = '';
    compareBanner.style.display   = 'none';
  }
});

// Footer Banner
document.querySelector('.footer-close')?.addEventListener('click', () => {
  document.querySelector('.footer')?.style && (document.querySelector('.footer').style.display = 'none');
});

// Heart Icons → SVG
document.querySelectorAll('.heart i.fa-heart').forEach(icon => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width',            '28');
  svg.setAttribute('height',           '28');
  svg.setAttribute('viewBox',          '0 0 24 24');
  svg.setAttribute('fill',             'none');
  svg.setAttribute('stroke',           'white');
  svg.setAttribute('stroke-width',     '1.3');
  svg.setAttribute('stroke-linecap',   'round');
  svg.setAttribute('stroke-linejoin',  'round');
  svg.innerHTML = '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>';
  icon.replaceWith(svg);
});