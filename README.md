# Swiss Postal Code Map Bookmarklet

A bookmarklet that extracts Swiss postal codes and URLs from tutti.ch listing pages and displays them on an interactive map.

## Files

- `bookmarklet-tutti-suche.js` - Original working bookmarklet that exports data to CSV
- `bookmarklet-dev.js` - Development version with map functionality
- `build-bookmarklet.js` - Build script to create minified bookmarklet
- `bookmarklet.txt` - Final minified bookmarklet ready for browser bookmark
- `test-map-from-testpage2.html` - Local test page for development
- `testpage2.html` - Sample tutti.ch page for testing

## Usage

1. Copy the content from `bookmarklet.txt`
2. Create a new bookmark in your browser
3. Paste the code as the bookmark URL
4. Visit a tutti.ch search results page
5. Click the bookmark to generate the map

## Development Workflow

1. Edit `bookmarklet-dev.js` for changes
2. Run `node build-bookmarklet.js` to build
3. Copy result from `bookmarklet.txt` to browser
4. Test with `test-map-from-testpage2.html` for local development

## Geocoding

Uses simple regional mapping based on Swiss postal code first digits:
- 1xxx: Geneva/Lausanne area
- 2xxx: Neuchâtel area  
- 3xxx: Bern area
- 4xxx: Basel area
- 5xxx: Aarau area
- 6xxx: Luzern area
- 7xxx: Graubünden area
- 8xxx: Zürich area
- 9xxx: St. Gallen area