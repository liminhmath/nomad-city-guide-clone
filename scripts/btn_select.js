export function createBtn_select(data) {
  const config = data.Btn_select;
  let html = "";

  html += `<div class="${config.wrapperClass}" data-tip="${config.tooltip}">`;
  
  html += `<select class="${config.selectClass}">`;

  for (let i = 0; i < config.options.length; i++) {
    const opt = config.options[i];
    const isSelected = opt.selected ? "selected" : "";
    
    html += `<option ${isSelected} value="${opt.value}">${opt.label}</option>`;
  }

  html += `</select>`;
  html += `</div>`;
  return html;
}