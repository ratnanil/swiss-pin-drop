function runBookmarklet() {
  console.log('Starting bookmarklet...');
  
  // EXACT copy of bookmarklet-tutti-suche.js logic, but collect data instead of CSV
  let locations = [];
  document.querySelectorAll(`div h2 a`).forEach((a) => {
    let plz = a.parentNode.previousSibling.innerText.split(`,`)[1].trim();
    let url = a.href.trim();
    if (plz.length === 4 && url !== ``) {
      locations.push({plz: plz, url: url});
    }
  });

  console.log('Total locations:', locations);

  if (locations.length === 0) {
    alert('No locations found!');
    return;
  }

  // Open new window with map
  let mapWindow = window.open('', '_blank', 'width=1000,height=700');
  
  mapWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
  <title>Swiss Postal Codes Map</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    body { margin: 0; font-family: Arial; }
    #map { height: 100vh; }
    .info { position: absolute; top: 10px; right: 10px; background: white; padding: 10px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.3); z-index: 1000; }
  </style>
</head>
<body>
  <div class="info">Found ${locations.length} locations</div>
  <div id="map"></div>
  
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const locations = ${JSON.stringify(locations)};
    console.log('Locations in map:', locations);
    
    const map = L.map('map').setView([46.8182, 8.2275], 8);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    const plzCoords = {
      '1': [46.5197, 6.6323],
      '2': [47.0024, 6.9395],
      '3': [46.9481, 7.4474],
      '4': [47.5596, 7.5886],
      '5': [47.3954, 8.0468],
      '6': [47.0502, 8.3093],
      '7': [46.7985, 9.8273],
      '8': [47.3769, 8.5417],
      '9': [47.4245, 9.3767]
    };
    
    locations.forEach(loc => {
      let firstDigit = loc.plz.charAt(0);
      let coords = plzCoords[firstDigit];
      console.log('PLZ:', loc.plz, 'First digit:', firstDigit, 'Coords:', coords);
      
      if (coords) {
        let lat = coords[0] + (Math.random() - 0.5) * 0.1;
        let lng = coords[1] + (Math.random() - 0.5) * 0.1;
        
        L.marker([lat, lng])
          .addTo(map)
          .bindPopup(\`PLZ: \${loc.plz}<br><a href="\${loc.url}" target="_blank">Open Link</a>\`);
      }
    });
  <\/script>
</body>
</html>
  `);
  
  mapWindow.document.close();
}