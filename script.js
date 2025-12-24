
var map = L.map('map').setView([37.2153, 28.3636], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

let markers = [];
let routeLine;

map.on('click', function (e) {
  let lat = e.latlng.lat;
  let lng = e.latlng.lng;


  let marker = L.marker([lat, lng]).addTo(map);
  markers.push(marker);


  if (markers.length >= 2) {
    calculateRoute();
  }
});


async function calculateRoute() {
  let coords = markers.map(m => `${m.getLatLng().lng},${m.getLatLng().lat}`).join(';');
  let url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=true`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    if (data.code === 'Ok') {
      let route = data.routes[0];


      document.getElementById('distance').innerText =
        (route.distance / 1000).toFixed(2) + " km";
      document.getElementById('time').innerText =
        Math.max(1, Math.round(route.duration / 60)) + " min";

    
      if (routeLine) map.removeLayer(routeLine);
      routeLine = L.geoJSON(route.geometry, {
        style: { color: '#e74c3c', weight: 5, opacity: 0.7 }
      }).addTo(map);

      
      updateDirections(route.legs);
    } else {
      console.error("OSRM error:", data);
    }
  } catch (err) {
    console.error("Rota hatası:", err);
  }
}


function buildTurkishInstruction(step) {
  const m = step.maneuver || {};
  const type = (m.type || "").toLowerCase();
  const modifier = (m.modifier || "").toLowerCase();


  const road = (step.name && step.name.trim().length > 0) ? step.name.trim() : "";
  const roadText = road ? ` ${road} yönünde` : "";

  
  const modTR = {
    left: "sola",
    right: "sağa",
    straight: "düz",
    slight_left: "hafif sola",
    slight_right: "hafif sağa",
    sharp_left: "keskin sola",
    sharp_right: "keskin sağa",
    uturn: "U dönüşü",
  };

  const turnDir = modTR[modifier] || "";

  
  switch (type) {
    case "depart":
      return `Başlangıç noktasından çıkın${roadText}`;
    case "arrive":
      return `Hedefe ulaştınız`;
    case "turn":
      if (turnDir) return `${turnDir.charAt(0).toUpperCase() + turnDir.slice(1)} dönün${roadText}`;
      return `Dönüş yapın${roadText}`;
    case "continue":
      return `Yola devam edin${roadText}`;
    case "new name":
      return `Yola devam edin${roadText}`;
    case "merge":
      return `Trafiğe katılın${roadText}`;
    case "on ramp":
      return `Rampa üzerinden otoyola çıkın${roadText}`;
    case "off ramp":
      return `Çıkış rampasından ayrılın${roadText}`;
    case "fork":
      if (turnDir) return `Yoldan ayrımda ${turnDir} yönü seçin${roadText}`;
      return `Yoldaki ayrımdan ilerleyin${roadText}`;
    case "roundabout":
    case "rotary":
      if (typeof m.exit === "number") return `Göbekli kavşaktan ${m.exit}. çıkıştan çıkın${roadText}`;
      return `Göbekli kavşağa girin${roadText}`;
    case "roundabout turn":
      if (typeof m.exit === "number") return `Göbekli kavşaktan ${m.exit}. çıkıştan çıkın${roadText}`;
      if (turnDir) return `Göbekli kavşakta ${turnDir} ilerleyin${roadText}`;
      return `Göbekli kavşakta ilerleyin${roadText}`;
    case "exit roundabout":
      if (typeof m.exit === "number") return `Göbekli kavşaktan ${m.exit}. çıkıştan çıkın${roadText}`;
      return `Göbekli kavşaktan çıkın${roadText}`;
    case "end of road":
      if (turnDir) return `Yol sonunda ${turnDir} dönün${roadText}`;
      return `Yol sonuna gelince yön değiştirin${roadText}`;
    default:
      if (road) return `Yola devam edin${roadText}`;
      return `Yol boyunca ilerleyin`;
  }
}

function updateDirections(legs) {
  let list = document.getElementById('steps-list');
  list.innerHTML = "";

  legs.forEach(leg => {
    leg.steps.forEach(step => {
      let li = document.createElement('li');
      let dist = Math.round(step.distance);
      let instruction = buildTurkishInstruction(step);

      li.innerText = `${instruction} (${dist} m)`;
      list.appendChild(li);
    });
  });
}


document.getElementById('clear-btn').addEventListener('click', function () {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
  if (routeLine) map.removeLayer(routeLine);

  document.getElementById('distance').innerText = "0.00 km";
  document.getElementById('time').innerText = "1 min";
  document.getElementById('steps-list').innerHTML = "";
});
