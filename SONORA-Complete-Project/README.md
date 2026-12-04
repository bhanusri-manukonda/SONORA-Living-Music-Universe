# SONORA — The Living Music Universe

A beginner-friendly 2D music adventure made with **HTML, CSS and JavaScript**. Explore five musical worlds, upload your own song, watch an audio-reactive visualizer, customise effects and complete quests to earn XP.

## Technology used

- **HTML** — page structure
- **CSS** — cosmic design, responsive layout and animations
- **JavaScript** — game logic, quests, navigation and progress
- **Canvas 2D** — animated planets, particles, rings and stars
- **Web Audio API** — reads audio frequency data for the SongVerse visualizer
- **localStorage** — saves XP, completed quests and custom visual settings in your browser

No React, Node.js, database or package installation is required for this beginner version.

## Run the project

1. Download and extract `SONORA-Complete-Project.zip`.
2. Open the extracted folder in VS Code.
3. Open `index.html` in your browser.

Recommended: install the **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.

## The five beginner-to-challenge levels

| Level | World | Experience |
|---|---|---|
| 1 | Pop Planet | Learn the galaxy and start exploring |
| 2 | Classical Clouds | Discover calm and melodic sounds |
| 3 | Rock Ridge | Explore energetic music |
| 4 | Neon Nebula | Enter electronic sound worlds |
| 5 | Fusion Kingdom | Reach the final musical realm |

Complete quests and collect XP to unlock higher levels. World exploration rewards XP too.

## Project features

### 1. Home
- Animated cosmic hero scene
- Five-level journey overview
- XP, explored worlds and completed quest summary

### 2. Melody Galaxy
- Five floating music islands
- Locked and unlocked worlds
- Island information and exploration rewards

### 3. SongVerse
- Upload a local audio file (MP3, WAV or another browser-supported audio format)
- Play and pause music
- Canvas visualizer reacts to audio frequency data
- Bass/mid/treble are represented through the overall frequency spectrum

### 4. BeatCraft Studio
- Cosmic orbs, beat rings and star shower styles
- Five colour atmospheres
- Adjustable animation speed and particle count
- Save your visual style in the browser

### 5. Rhythm Quest
- Five beginner-friendly quests
- XP rewards and progress
- Five-level unlock system

## Folder structure

```text
SONORA-Complete-Project/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Important notes

- This is a **front-end educational prototype**. It does not need a backend.
- Progress is saved in the browser that you use. Clearing browser site data may remove it.
- Music files are read locally in your browser; they are not uploaded to a server.
- Audio visualisation works after you upload a song and press Play. Some browsers require a user action before audio analysis can start.
- Beat detection is not included as a precise feature. The visualiser reacts to frequency energy, not guaranteed individual beat detection.
- Use music that you own, have permission to use, or is appropriately licensed.
- Google Fonts is used for typography; an internet connection is needed for those fonts. The rest of the app runs locally.

## Beginner-friendly code map

- Start with `index.html` to understand the pages and buttons.
- Open `style.css` to change colours, spacing, backgrounds and animations.
- Open `app.js` to change the levels, XP rewards, quests and visualizer logic.

## Future upgrades

1. Add real rhythm timing challenges.
2. Add avatar customisation and collectible badges.
3. Add more island art and animated characters.
4. Add user accounts and cloud saves with a backend.
5. Add sharing and collaboration after the core game is stable.

**SONORA:** Don't just listen. Explore it. Play it. Create it.
