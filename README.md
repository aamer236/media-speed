# Quick Speed Controller (Firefox Extension)

A lightweight Firefox extension that adds global hotkeys and a draggable overlay to control HTML5 video speeds (YouTube, Vimeo, etc.). No more diving into nested settings menus.

## Features
* **Hotkeys:** `D` for +0.1 speed, `S` for -0.1 speed, and `R` to reset to 1.0x.
* **Draggable UI:** A clean, minimal floating badge showing the current speed that you can drag anywhere.
* **SPA-Aware Auto-Reset:** Uses a `MutationObserver` to track layout shifts and automatically reset the speed to 1.0x when you change videos or navigate pages on Single Page Applications (like YouTube).
* **Input Protection:** Won't trigger if you are actively typing in comment sections, inputs, or search bars.

## Project Structure
```text
├── manifest.json   # Extension configuration
└── content.js      # Script handling DOM manipulation and key listeners


Local Installation

    Download this repository.

    Open Firefox and navigate to about:debugging.

    Click "This Firefox" in the left sidebar.

    Click "Load Temporary Add-on..." and select the manifest.json file.
