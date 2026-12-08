// WiFi SVG icon
const wifiIcon = `<svg width="20" fill="white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
  <path d="M634.91 154.88C457.74-8.99 182.19-8.93 5.09 154.88c-6.66 6.16-6.79 16.59-.35 22.98l34.24
  33.97c6.14 6.1 16.02 6.23 22.4.38 145.92-133.68 371.3-133.71 517.25 0 6.38 5.85 16.26 5.71
  22.4-.38l34.24-33.97c6.43-6.39 6.3-16.82-.36-22.98zM320 352c-35.35 0-64 28.65-64 64s28.65 64
  64 64 64-28.65 64-64-28.65-64-64-64zm202.67-83.59c-115.26-101.93-290.21-101.82-405.34 0-6.9
  6.1-7.12 16.69-.57 23.15l34.44 33.99c6 5.92 15.66 6.32 22.05.8 83.95-72.57 209.74-72.41 293.49
  0 6.39 5.52 16.05 5.13 22.05-.8l34.44-33.99c6.56-6.46 6.33-17.06-.56-23.15z"/>
</svg>`;

// DESTINATION CARD
function buildDestinationCard(card) {
  let aqiHTML = card.aqi !== null ? `<div class="data-value"><span class="data-text">AQI</span><span class="value-data">${card.aqi}</span></div>` : "";
  let aqiIconHTML = card.aqi_icon !== null ? `<span class="emoji-2">${card.aqi_icon}</span>` : "";
  let heatIconHTML = card.heat_icon !== null ? `<span class="emoji-2">${card.heat_icon}</span>` : "";

  let statsHTML = `
    <div class="data-row"><span class="label-row">⭐ Overall</span><div class="stat-bar-row"><div class="stat-bar ${card.stats.overall.color} w${card.stats.overall.value}"></div></div></div>
    <div class="data-row"><span class="label-row">💵 Cost</span><div class="stat-bar-row"><div class="stat-bar ${card.stats.cost.color} w${card.stats.cost.value}"></div></div></div>
    <div class="data-row"><span class="label-row">📡 Internet</span><div class="stat-bar-row"><div class="stat-bar ${card.stats.internet.color} w${card.stats.internet.value}"></div></div></div>
    <div class="data-row"><span class="label-row">👍 Liked</span><div class="stat-bar-row"><div class="stat-bar ${card.stats.liked.color} w${card.stats.liked.value}"></div></div></div>
    <div class="data-row"><span class="label-row">👮 Safety</span><div class="stat-bar-row"><div class="stat-bar ${card.stats.safety.color} w${card.stats.safety.value}"></div></div></div>`;

  return `
    <div class="card">
      <img class="images-city" src="${card.image}" alt="${card.alt}">
      <div class="card-design-before">
        <div class="design-top">
          <div class="top-label-left"><span class="number">${card.number}</span><div class="line"></div></div>
          <div class="top-label-right"><span class="wifi-icon">${wifiIcon}</span><span class="wifi-text">${card.wifi}<br><small>Mbps</small></span></div>
        </div>
        <div class="name-city"><span class="city">${card.city}</span><span class="country">${card.country}</span></div>
        <div class="design-bottom">
          <div class="bottom-label-left">
            <span class="text-feels color-white">FEELS ${card.feels}°</span>
            <div class="weather-emoji"><span class="emoji-1">${card.weather_icon}</span><span class="weather-value color-white">${card.temp}°</span>${heatIconHTML}${aqiHTML}${aqiIconHTML}</div>
          </div>
          <div class="bottom-label-right"><div class="amount">${card.price}</div><div class="label">For a Nomad</div></div>
        </div>
      </div>
      <div class="card-hover">
        <div class="top-card-hover"><span class="heart"><i class="fa-regular fa-heart"></i></span><span class="close" data-tooltip="Hide">✕</span></div>
        <div class="card-hover-data">${statsHTML}</div>
      </div>
    </div>`;
}

// AD SAFETYWING──
function buildAdSafetywing(card) {
  return `
    <div class="card ad-card">
      <img class="images-card-right" src="${card.image}" alt="safetywing">
      <div class="text-card-5">
        ${card.text}
        <button>${card.button}</button>
        <span style="margin-top:40px;">Ad</span>
      </div>
    </div>`;
}

// AD GRID/GIRL CARD─
function buildAdGirl(card) {
  return `
    <div class="card ad-card">
      <img class="images-city" src="${card.image}" alt="Grid">
      <div class="card-design-before">
        <div class="name-city"><span class="city" style="margin-top:100px;">${card.text}</span></div>
        <div class="design-bottom"><div class="bottom-label-right"><div class="amount" style="margin-left:120px;">${card.views}</div></div></div>
      </div>
      <div class="card-hover"></div>
    </div>`;
}

// AD RESIDENCY CARD─
function buildAdResidency(card) {
  return `
    <div class="card ad-card">
      <img class="images-card-right" src="${card.image}" alt="residency">
      <div class="text-card-5">
        ${card.text}
        <button>${card.button}</button>
        <span>Ad</span>
      </div>
    </div>`;
}

// MEETUPS CARD
function buildMeetupsCard(card) {
  let meetupsHTML = card.meetups.map(m => {
    let extraHTML = m.extra_profiles.length > 0 ? 
      `<div class="img-right">${m.extra_profiles.map(p => `<img src="${p}" alt="profile">`).join('')}</div>` : "";
    
    return `
      <div class="block-text">
        <div class="text-right-next">
          <img src="${m.image}" alt="${m.city}">
          <p>${m.date}: ${m.city}</p>
          <button class="btn-small">${m.rsvps} RSVPS</button>
        </div>
        ${extraHTML}
      </div>`;
  }).join('');

  return `
    <div class="card card-10 ad-card">
      <div class="card-10-conten">
        <div class="card-10-top"><p>${card.title}</p></div>
        <div class="data-card-10">${meetupsHTML}<button class="btn-see">See upcoming meets</button></div>
      </div>
    </div>`;
}

// AVATAR CARD─
function buildAvatarCard(card, extraClass) {
  let avatarsHTML = card.avatars.map(a => `
    <div class="avatar-wrapper">
      <div class="avatar"><img src="${a.image}" alt="Nomad"></div>
      <div class="privacy-popup">
        <img src="${a.image}" class="popup-blur-img" alt="">
        <div class="blurred-text-area"><p>Nomad username</p><p>${a.job}</p><p>${a.location}</p></div>
        <div class="privacy-text">Hidden for non-members</div>
      </div>
    </div>`).join('');

  return `
    <div class="card ${extraClass} ad-card">
      <div class="card-header"><h2>${card.title}</h2></div>
      <div class="row5-body"><div class="avatar-grid">${avatarsHTML}</div></div>
    </div>`;
}

// CHAT CARD
function buildChatCard(card) {
  return `
    <div class="card ad-card">
      <div class="card-header"><h2>${card.title}</h2></div>
      <div class="card-img33">
        <img src="${card.image}" alt="model">
        <button>${card.button}</button>
      </div>
    </div>`;
}

// MAIN EXPORT─
export function createBlockCard(data) {
  let allRowsHTML = "";

  for (let r = 0; r < data.rows.length; r++) {
    let rowHTML = "";
    let cards = data.rows[r].cards;

    for (let c = 0; c < cards.length; c++) {
      let card = cards[c];
      
      switch(card.type) {
        case "destination":       rowHTML += buildDestinationCard(card); break;
        case "ad_safetywing":     rowHTML += buildAdSafetywing(card); break;
        case "ad_girl":           rowHTML += buildAdGirl(card); break;
        case "ad_residency":      rowHTML += buildAdResidency(card); break;
        case "special_meetups":   rowHTML += buildMeetupsCard(card); break;
        case "special_traveling": rowHTML += buildAvatarCard(card, "card-20"); break;
        case "special_members":   rowHTML += buildAvatarCard(card, "card-20"); break;
        case "special_chat":      rowHTML += buildChatCard(card); break;
        default: console.warn(`Unknown card type: ${card.type}`);
      }
    }
    allRowsHTML += `<div class="card-row">${rowHTML}</div>`;
  }
  return allRowsHTML;
}