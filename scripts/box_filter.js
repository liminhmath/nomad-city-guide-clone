export function createSidebar(data) {
  let html = "";

  for (let i = 0; i < data.length; i++) {
    let section = data[i];

    if (section.heading) {
      html += '<div class="nl-sidebar-heading">' + section.heading + '</div>';
    }

    if (section.groups) {
      for (let j = 0; j < section.groups.length; j++) {
        let group = section.groups[j];
        html += '<div class="nl-pill-group">';
        for (let k = 0; k < group.items.length; k++) {
          let item = group.items[k];
          let className = item.class ? item.class : "";
          html += '<span class="nl-pill-btn ' + className + '" data-tip="' + item.tip + '">' + item.label + '</span>';
        }
        html += '</div>';
      }
    }

    if (section.special_pills) {
      html += '<div class="nl-pill-group">';
      for (let j = 0; j < section.special_pills.length; j++) {
        let pill = section.special_pills[j];
        let className = pill.class ? pill.class : "";
        html += '<span class="nl-pill-btn ' + className + '">' + pill.label + '</span>';
      }
      html += '</div>';
    }

    if (section.dual_rows) {
      for (let j = 0; j < section.dual_rows.length; j++) {
        let row = section.dual_rows[j];
        let ghost = row[1] === "" ? "nl-pill-ghost" : "";
        html += '<div class="nl-dual-row">';
        html += '<span class="nl-pill-btn nl-pill-solo">' + row[0] + '</span>';
        html += '<span class="nl-pill-btn nl-pill-solo ' + ghost + '">' + row[1] + '</span>';
        html += '</div>';
      }
    }

    if (section.regions) {
      html += '<div class="nl-region-grid">';
      for (let j = 0; j < section.regions.length; j++) {
        let reg = section.regions[j];
        html += '<span class="nl-region-cell ' + reg.class + '">' + reg.icon + '<br>' + reg.name + '</span>';
      }
      html += '</div>';
    }

    if (section.type === "passport-selectors") {
      for (let j = 0; j < section.selectors.length; j++) {
        html += '<select class="nl-passport-select">';
        html += '<option selected value="">' + section.selectors[j] + '</option>';
        for (let k = 0; k < section.passports.length; k++) {
          let p = section.passports[k];
          html += '<option>' + p.name + ' ' + p.flag + '</option>';
        }
        html += '</select>';
        
        if (j < section.selectors.length - 1) {
          html += '<div class="nl-plus-divider">+</div>';
        }
      }

      if (section.footer_rows) {
        for (let j = 0; j < section.footer_rows.length; j++) {
          let row = section.footer_rows[j];
          html += '<div class="nl-dual-row">';
          html += '<span class="nl-pill-btn nl-pill-solo">' + row[0] + '</span>';
          html += '<span class="nl-pill-btn nl-pill-solo">' + row[1] + '</span>';
          html += '</div>';
        }
      }
    }
  }

  return html;
}

export function openFilter(){
    const btnFilter = document.querySelector('.btn-felter');
    const filterBar = document.getElementById('nl-filter-sidebar');
    const mainMain = document.querySelector('.main-main');

if (btnFilter && filterBar) {
    btnFilter.addEventListener('click', () => {
    const isOpen = filterBar.classList.toggle('open');

    if (mainMain) {
      mainMain.classList.toggle('sidebar-active', isOpen);
    }

    btnFilter.textContent = isOpen ? 'Close filters' : 'Filters';

    if (isOpen) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  document.addEventListener('click', (e) => {
    if (
      filterBar.classList.contains('open') &&
      !filterBar.contains(e.target) &&
      !btnFilter.contains(e.target)
    ) {
      filterBar.classList.remove('open');
      if (mainMain) {
        mainMain.classList.remove('sidebar-active');
      }
      btnFilter.textContent = 'Filters';
    }
  });
}
}