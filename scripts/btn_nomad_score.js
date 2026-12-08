export function createNomadScoreSelector(data) {
  const config = data.nomad_scores_selector;
  let html = "";

  html += `<div class="${config.wrapperClass}" data-tip="${config.tooltip}">`;
  html += `<select class="${config.selectClass}">`;
  
  for (let i = 0; i < config.groups.length; i++) {
    const group = config.groups[i];
    html += `<optgroup label="${group.label}">`;

    for (let j = 0; j < group.options.length; j++) {
      const opt = group.options[j];
      const isSelected = opt.selected ? "selected" : "";
      html += `<option ${isSelected} value="${opt.value}">${opt.label}</option>`;
    }

    html += `</optgroup>`;
  }

  html += `</select>`;
  
  html += `<div class="arrow-img"><img src="images/arrow.svg" alt="arrow"></div>`;
  html += `</div>`;

  return html;
}