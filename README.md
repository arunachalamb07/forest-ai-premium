# Forest Guard AI — Premium UI Prototype

A redesigned, responsive wildfire-intelligence dashboard prototype with animated UI, risk visualization, virtual sensor controls, event history and a schematic forest-zone view.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or open it directly in a modern browser.
4. Use the scenario controls to change simulated environmental readings.

## Project files
- `index.html` — semantic dashboard structure
- `style.css` — responsive premium interface, transitions and motion
- `script.js` — demo risk calculation, sensor simulation and alert history

## Included enhancements
- Premium dark-green visual system and responsive layout
- Animated hero artwork, status indicators, entrance transitions and hover feedback
- Live-updating risk gauge and severity messaging
- Sensor telemetry cards and scenario sliders
- Safe/high-risk preset scenarios
- Alert event log with clear action
- Optional dark theme toggle
- Reduced-motion accessibility support

## Important: prototype limitations
This remains a browser simulation. It does not connect to ESP32, DHT22, smoke sensors, GPS, a cloud backend, notification services or emergency responders. The map is illustrative and not geographic data. The risk formula and thresholds are demonstration logic only and are not validated for operational wildfire prediction. Do not use this prototype for real-world safety or evacuation decisions.

## What is required before commercial deployment
1. Field-tested sensor hardware and calibration.
2. A secure backend, device identity, telemetry ingestion and database.
3. A validated risk model trained and evaluated on representative regional data.
4. Real map/GIS layers and accurate device coordinates.
5. Authentication, roles, audit logs, encryption and monitoring.
6. Reliable alert delivery, acknowledgement workflows and human verification.
7. Field trials, documented accuracy/false-alarm metrics, maintenance plans and compliance review.
