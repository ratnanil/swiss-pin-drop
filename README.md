# Swiss Postal Code Map Bookmarklet

A bookmarklet that extracts Swiss postal codes and URLs from tutti.ch listing pages and displays them on an interactive map.

## Files

- `bookmarklet-tutti-suche.js` - Original working bookmarklet that exports data to CSV
- `bookmarklet-dev.js` - Development version with map functionality (readable with comments)
- `build-bookmarklet.js` - Build script to create minified bookmarklet
- `bookmarklet.txt` - **Final minified bookmarklet ready for browser bookmark**
- `test-map-from-testpage2.html` - Local test page for development
- `testpage2.html` - Sample tutti.ch page for testing

## Quick Start

1. **Copy the bookmarklet**: Copy the entire content from `bookmarklet.txt`
2. **Create bookmark**: In your browser, create a new bookmark
3. **Paste as URL**: Paste the copied code as the bookmark URL (starts with `javascript:`)
4. **Test**: Visit a tutti.ch search results page and click your bookmark
5. **View map**: A new window will open with Swiss locations plotted on the map

## How It Works

The bookmarklet uses the same proven extraction logic as the original CSV exporter:

```javascript
// Extracts postal codes and URLs from tutti.ch DOM structure
document.querySelectorAll(`div h2 a`).forEach((a) => {
  let plz = a.parentNode.previousSibling.innerText.split(`,`)[1].trim();
  let url = a.href.trim();
  if (plz.length === 4 && url !== ``) {
    locations.push({plz: plz, url: url});
  }
});
```

Then creates an interactive Leaflet map with regional Swiss geocoding.

## Development Workflow

### 1. Local Development & Testing

```bash
# Start local server for testing
python3 -m http.server 8001

# Open test page
# http://localhost:8001/test-map-from-testpage2.html
```

### 2. Making Changes

1. **Edit** `bookmarklet-dev.js` (readable version with comments)
2. **Test locally** using the test page
3. **Build** the production bookmarklet:
   ```bash
   node build-bookmarklet.js
   ```
4. **Copy** the result from `bookmarklet.txt` to your browser bookmark

### 3. Build Process Details

The `build-bookmarklet.js` script:

1. **Removes function wrapper** (`function runBookmarklet() { ... }`)
2. **Strips comments** carefully (avoiding URLs like `https://`)
   - Removes line comments starting with `//` 
   - Removes block comments `/* ... */`
   - Preserves `//` in URLs
3. **Minifies whitespace** (collapses multiple spaces)
4. **Wraps in bookmarklet format** (`javascript:(()=>{...})();`)

**Important**: Comments must be removed because bookmarklets run as single-line JavaScript.

### 4. Testing Strategy

- **Local testing**: Use `test-map-from-testpage2.html` with real tutti.ch data
- **Extraction validation**: Test the DOM parsing logic separately
- **Map functionality**: Verify Leaflet integration and Swiss geocoding
- **Browser testing**: Test the final bookmarklet in different browsers

## Technical Details

### DOM Structure Expected
```html
<div>
  Location, PLZ
  <h2><a href="listing-url">Title</a></h2>
</div>
```

### Geocoding Strategy
Uses simple regional mapping based on Swiss postal code first digits:
- **1xxx**: Geneva/Lausanne area (46.5197, 6.6323)
- **2xxx**: Neuchâtel area (47.0024, 6.9395)
- **3xxx**: Bern area (46.9481, 7.4474)
- **4xxx**: Basel area (47.5596, 7.5886)
- **5xxx**: Aarau area (47.3954, 8.0468)
- **6xxx**: Luzern area (47.0502, 8.3093)
- **7xxx**: Graubünden area (46.7985, 9.8273)
- **8xxx**: Zürich area (47.3769, 8.5417)
- **9xxx**: St. Gallen area (47.4245, 9.3767)

Markers are randomly offset within each region to avoid overlapping.

### Dependencies
- **Leaflet**: Loaded from CDN for mapping functionality
- **OpenStreetMap**: Tile provider for base map

## Future Improvements

- **Precise geocoding**: Use comprehensive Swiss postal code database
- **API-based geocoding**: Implement Swiss Federal Geoportal API for exact coordinates
  ```
  https://api3.geo.admin.ch/rest/services/api/SearchServer?searchText=8820&origins=zipcode&type=locations&sr=4326&geometryFormat=geojson
  ```
- **Clustering**: Group nearby markers for better visualization  
- **Filters**: Allow filtering by postal code region or price range
- **Mobile optimization**: Responsive design for mobile devices