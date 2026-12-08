export function createSearchDropdown(data) {
  const columns = data?.columns || data?.Search_Dropdown?.columns || [];

  if (!Array.isArray(columns) || columns.length === 0) {
    return "";
  }

  let html = "";

  for (let i = 0; i < columns.length; i++) {
    html += '<div class="search-col">';
    
    let options = columns[i].options || [];
    for (let j = 0; j < options.length; j++) {
      let opt = options[j];
      html += '<span class="search-option" data-tip="' + opt.tip + '">' + opt.label + '</span>';
    }
    
    html += '</div>';
  }

  return html;
}

export function opensearch(){
  const searchInputField = document.getElementById('search-input-field');
const searchDropdown = document.getElementById('search-dropdown');
const searchWrapper = document.getElementById('search-wrapper');
const plusBtn = document.querySelector('.pluds');

if (searchInputField && searchDropdown && searchWrapper) {

  searchInputField.addEventListener('focus', () => {
    searchDropdown.classList.add('open');
    searchWrapper.classList.add('active');
    searchInputField.placeholder = 'Type to search'; 
    plusBtn.style.display = 'none'; 
  });

  searchInputField.addEventListener('blur', () => {
    if (!searchWrapper.contains(document.activeElement)) {
      searchInputField.placeholder = 'Search or filter'; 
      plusBtn.style.display = 'flex'; 
    }
  });

  plusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    searchDropdown.classList.remove('open');
    searchWrapper.classList.remove('active');
    searchInputField.blur();
  });

  document.addEventListener('click', (e) => {
    if (!searchWrapper.contains(e.target)) {
      searchDropdown.classList.remove('open');
      searchWrapper.classList.remove('active');
      searchInputField.placeholder = 'Search or filter';
      plusBtn.style.display = 'flex';
    }
  });
}
}
