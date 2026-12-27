# Loria Duo in 3D

Interactive 3D model of an Atlantic Loria Duo 6006, the indoor unit of an air-to-water heat pump, with a NIBE UKV 40 buffer tank and the surrounding pipework. Runs in the browser.

### [▶ Open the live demo](https://zappel-non-ai.github.io/Loria-Duo-3D/)

[![3D model of the Loria Duo with the front panel removed](images/open.png)](https://zappel-non-ai.github.io/Loria-Duo-3D/)

## Screenshots

<table>
<tr>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/closed.png" alt="Closed cabinet" width="100%"></a><br><b>Closed cabinet</b><br>With the front panel in place.</td>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/inside.png" alt="Inside the module" width="100%"></a><br><b>Inside the module</b><br>Dirt separator, heat exchanger, pump and wiring.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/legend.png" alt="Legend" width="100%"></a><br><b>Legend</b><br>Description, specifications and part codes.</td>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/water-flow.png" alt="Water flow" width="100%"></a><br><b>Water flow</b><br>Heating mode: red is supply, orange is return.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/condensation-map.png" alt="Condensation map" width="100%"></a><br><b>Condensation map</b><br>Shows which parts get wet, are borderline or stay dry.</td>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/cross-section.png" alt="Cross-section" width="100%"></a><br><b>Cross-section</b><br>Cut through the cabinet from the front.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/hot-water-tank.png" alt="Hot water tank" width="100%"></a><br><b>Hot water tank</b><br>Coil, anode, sensor and heating element, based on the manual drawing.</td>
<td width="50%" valign="top"><a href="https://zappel-non-ai.github.io/Loria-Duo-3D/"><img src="images/cable-grommet.png" alt="Cable grommet" width="100%"></a><br><b>Cable grommet</b><br>One of the two openings at the back.</td>
</tr>
</table>

## Features

- **Legend** with the part numbers from the installation manual. Click a part for a description, specifications and the Atlantic and Remeha part codes.
- **Views and cross-sections** from the front, the sides and the top.
- **Water flow** for cooling, heating and hot water.
- **Condensation map**: enter room temperature, humidity and supply temperature to see which parts may get wet.
- **Open or closed cabinet**, a tilting electrical box, and parts you can hide.

## Controls

| Action | Mouse | Touch |
| --- | --- | --- |
| Rotate | Drag | One finger |
| Zoom | Scroll | Pinch |
| Move up or down | Shift + scroll, or arrow keys | Slider on the right |
| Select a part | Click | Tap |

## Run it locally

Download the repository and open `index.html`. There is nothing to install.

## Good to know

- Recreated from photos and the installation manual. The outer dimensions of the cabinet follow the manual; the inside of the tank is based on figure 7 of that manual; many other dimensions are estimates. Do not use the model to order or cut parts to size.
- The pipework and buffer tank belong to one existing installation. Yours may look different.
- Check part codes with your supplier before ordering.
- This is not an official product of Atlantic, Remeha or NIBE. Brand names belong to their owners.
- Work on the refrigerant circuit is reserved for certified technicians.

## Third-party software

[three.js](https://threejs.org) r128, MIT license (see `vendor/LICENSE-three.js.txt`).
