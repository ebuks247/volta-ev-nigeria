# Volta EV Nigeria

The website for **Volta EV**: electric motorcycles, kekes and cars for Nigerian riders, transporters and fleets.

Customers can:
- browse vehicles and prices in naira,
- see their weekly hire-to-own payment,
- apply to hire, or ask for a bulk quote (both open WhatsApp),
- preview the fleet dashboard.

## How to change things (no coding needed)

Open `script.js` on GitHub, click the pencil ✏️ icon, change the text, then click **Commit changes**. The live site updates in about a minute.

- **Your WhatsApp number:** change `WHATSAPP_NUMBER` at the top (format `2348012345678`).
- **Vehicles and prices:** change the list called `VEHICLES`.
- **Hire payments:** change the list called `PLANS`.

Address and email are in `index.html`. Search for `[Office address` and `[email`.

## Files

- `index.html`: the homepage
- `connect.html`: Volta Connect (agent business)
- `direct.html`: Volta Direct (import and sell)
- `hire.html`: Volta Hire (hire to own)
- `styles.css`: colours and layout
- `script.js`: vehicles, calculator and forms
- `assets/logo-mark.svg`: the Volta logo

## Photo credits

Vehicle photos are from Unsplash and free to use under the Unsplash License: including Ather Energy, Om Kamath, Anisa Gauri, Zoshua Colah and Benjamin Brunner.

## Vehicles page

`vehicles.html` lists every vehicle in `VEHICLES` (in `script.js`), 10 per page, with filters for type,
availability, how you pay and weekly payment. To add a vehicle, add a line to `VEHICLES` and a photo to `PHOTOS`.
The home page shows the first six.

## Vehicle pages and the 360° view

Every vehicle has its own page, `vehicle.html?id=<name>` (for example `vehicle.html?id=range-extender-suv`), with a Photos tab and a 360° view tab.
Clicking a card opens it. To give a vehicle a 360° view, add one of these to its line in `VEHICLES`:

- `photos: ["suv", "suv2", ...]`: extra photos for the Photos tab (names from `PHOTOS` in `script.js`)
- `spin: ["photo-1.jpg", "photo-2.jpg", ...]`: 24 to 36 photos taken while walking around the vehicle, in order
- `model: "vehicle.glb"`: a 3D model of the vehicle

Without either, the page shows the normal photo.

## Design system: shapes

Every surface on the site uses one of four corner sizes, set at the top of `styles.css`:

| Token | Size | Used for |
|---|---|---|
| `--r` | 20px | Cards and panels (vehicle cards, business cards, forms, calculators, tables) |
| `--r-in` | 14px | Photos and boxes inside a card |
| `--r-sm` | 12px | Form fields and small boxes |
| `--pill` | fully round | Buttons, tags, chips, toggles and tabs |

Cards follow the vehicle card: white, a thin grey border, 8px of padding around an inset rounded photo, and a soft lift on hover.
