# 🌌 SONORA — The Living Music Universe

<p align="center">
  <strong>Don't Just Listen. Explore It. Play It. Create It.</strong>
</p>

<p align="center">
  An interactive 2D music adventure where sound transforms into a magical universe.
  Explore musical worlds, experience audio-reactive animations, customise visual effects,
  and complete quests as you progress through five exciting levels.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-SONORA-8A5CF6?style=for-the-badge" alt="SONORA Project">
  <img src="https://img.shields.io/badge/Type-2D%20Music%20Adventure-EC70B7?style=for-the-badge" alt="2D Music Adventure">
  <img src="https://img.shields.io/badge/Status-Frontend%20Prototype-20A779?style=for-the-badge" alt="Frontend Prototype">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/Canvas%202D-FF6F61?style=flat">
  <img src="https://img.shields.io/badge/Web%20Audio%20API-8A5CF6?style=flat">
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Project Vision](#-project-vision)
- [Five Musical Worlds](#-five-musical-worlds)
- [Key Features](#-key-features)
- [Application Modules](#-application-modules)
- [How SONORA Works](#-how-sonora-works)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [How to Play](#-how-to-play)
- [Testing](#-testing)
- [Current Limitations](#-current-limitations)
- [Future Enhancements](#-future-enhancements)
- [Learning Outcomes](#-learning-outcomes)
- [Author](#-author)

---

## 🌠 Overview

**SONORA — The Living Music Universe** is a beginner-friendly 2D interactive music adventure built using HTML, CSS and JavaScript.

Unlike traditional music players, SONORA combines music exploration, game progression, creative visualisation and interactive experiences in one platform.

Users can explore different musical environments, upload their own audio files, watch animated visual effects respond to sound, customise visual styles and complete quests to unlock new worlds.

The main idea is to transform music listening into an interactive visual journey.

## 💫 Project Vision

> What if every song had its own universe?

SONORA explores this idea by connecting music with animation and game-based interaction.

The project aims to provide:

- An engaging way to discover different music genres.
- A visual experience where sound influences animations.
- A simple creative studio for customising music visualisations.
- A beginner-friendly gaming experience with five progressive levels.
- A rewarding exploration system using XP and quests.

---

## 🪐 Five Musical Worlds

SONORA contains five progressive levels, starting with simple exploration and gradually moving towards more challenging experiences.

| Level | Musical World | Experience | Difficulty |
|---|---|---|---|
| 01 | 🩷 Pop Planet | Explore your first musical island | Beginner |
| 02 | ☁️ Classical Clouds | Discover peaceful and melodic sounds | Easy |
| 03 | ⚡ Rock Ridge | Experience energetic musical environments | Intermediate |
| 04 | 💜 Neon Nebula | Explore electronic music-inspired visuals | Advanced |
| 05 | ✨ Fusion Kingdom | Reach the final musical universe | Challenge |

### Level progression

- Explore worlds to earn experience points.
- Complete quests to collect additional XP.
- Unlock new musical environments as you progress.
- Track your achievements through the game interface.

---

## 🚀 Key Features

### 🌌 1. Interactive Cosmic Environment

- Animated galaxy backgrounds.
- Floating musical islands.
- Glowing planets and stars.
- Particle effects and atmospheric animations.
- Interactive world exploration.

### 🎧 2. SongVerse — Audio-Reactive Music Visualizer

- Upload local MP3, WAV and other browser-supported audio files.
- Play and pause uploaded music.
- Visualise audio using Canvas 2D.
- React to frequency changes in real time.
- Create an immersive music-listening experience.

### 🎨 3. BeatCraft Studio — Visual Customisation

- Choose different visualizer styles.
- Customise colour atmospheres.
- Adjust animation speed.
- Control particle quantity.
- Save preferred visual settings locally.

### 🎮 4. Rhythm Quest — Game Progression

- Five beginner-friendly levels.
- Interactive quests and challenges.
- XP reward system.
- Unlockable musical worlds.
- Track completed quests and progress.

### 🏆 5. Progress and Rewards

- Earn XP by exploring worlds.
- Complete missions to earn rewards.
- Save game progress in browser storage.
- Continue your adventure using saved progress in the same browser.

---

## 🧩 Application Modules

| Module | Main Responsibility |
|---|---|
| Home | Welcome screen and journey overview |
| Melody Galaxy | Explore five musical islands |
| SongVerse | Music upload and audio visualisation |
| BeatCraft Studio | Customise visual effects |
| Rhythm Quest | Missions, rewards and progression |

---

## ⚙️ How SONORA Works

SONORA uses browser-based technologies to connect uploaded music with animated visual effects.

### Audio visualisation workflow

1. The user selects a local music file.
2. The browser loads the audio using the Web Audio API.
3. An audio analyser reads frequency information.
4. JavaScript processes the frequency data.
5. Canvas 2D draws animations based on the audio values.
6. The visual effects continuously update while music plays.

### Audio-to-visual workflow

```mermaid
flowchart TD
    A[Upload Local Music] --> B[HTML Audio Player]
    B --> C[Web Audio API]
    C --> D[AnalyserNode]
    D --> E[Frequency Data]
    E --> F[JavaScript Processing]
    F --> G[Canvas 2D Rendering]
    G --> H[Animated Music Visualizer]
```

The visualizer reacts to audio frequency energy. It does not currently provide guaranteed, precise beat detection.

---

## 🏗️ System Architecture

SONORA follows a simple browser-based frontend architecture.

```mermaid
flowchart TB
    A[User Interface - HTML] --> B[CSS Styling and Animations]
    A --> C[JavaScript Application Logic]
    C --> D[Melody Galaxy]
    C --> E[SongVerse]
    C --> F[BeatCraft Studio]
    C --> G[Rhythm Quest]
    E --> H[Web Audio API]
    H --> I[Frequency Analysis]
    I --> J[Canvas 2D Visualizer]
    C --> K[localStorage]
    K --> L[Saved Progress and Settings]
```

### Architecture explanation

- **Presentation Layer:** HTML and CSS manage the user interface and appearance.
- **Application Layer:** JavaScript manages navigation, interactions, quests and progression.
- **Audio Layer:** Web Audio API reads and analyses audio frequency information.
- **Visual Layer:** Canvas 2D renders animated elements and audio-reactive effects.
- **Storage Layer:** localStorage saves user progress and visual preferences.

---

## 💻 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Layout, styling and animations |
| JavaScript | Application and game logic |
| Canvas 2D | Animated visual rendering |
| Web Audio API | Audio analysis and frequency data |
| localStorage | Local progress and settings storage |
| Google Fonts | Typography |

**Why this technology stack?**

The project uses technologies suitable for beginners and frontend development learners. It avoids unnecessary frameworks and backend complexity, making the code easier to understand, modify and maintain.

---

## 📁 Project Structure

```text
SONORA-Complete-Project/
│
├── index.html          # Application structure
│
├── style.css           # Styling, animations and responsive design
│
├── app.js              # Game logic, audio and visualizer
│
└── README.md           # Project documentation
```

### Code responsibilities

| File | Description |
|---|---|
| `index.html` | Contains the application interface and main elements |
| `style.css` | Controls colours, layout, backgrounds and animations |
| `app.js` | Handles navigation, music playback, quests, XP and Canvas effects |
| `README.md` | Explains the project and its setup |

---

## 🛠️ Installation and Setup

### Prerequisites

- A computer with Windows, macOS or Linux.
- Visual Studio Code or another code editor.
- A modern web browser.
- Git (optional, for version control).

**No installation of Node.js, React, Express or MongoDB is required.**

### Step 1 — Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/SONORA-Living-Music-Universe.git
```

### Step 2 — Open the project

```bash
cd SONORA-Living-Music-Universe
```

### Step 3 — Open in VS Code

```bash
code .
```

Alternatively, open the extracted project folder directly in VS Code.

### Step 4 — Run the application

Open `index.html` in your browser.

**Recommended:** Use the Live Server extension in VS Code.

1. Install Live Server.
2. Right-click `index.html`.
3. Select **Open with Live Server**.
4. Explore SONORA in your browser.

---

## 🎮 How to Play

1. Open the SONORA home screen.
2. Enter the Melody Galaxy.
3. Explore the available musical islands.
4. Complete the exploration activities.
5. Visit SongVerse and upload a local music file.
6. Press Play to experience audio-reactive visuals.
7. Open BeatCraft Studio and customise the effects.
8. Visit Rhythm Quest and complete available missions.
9. Earn XP and unlock additional musical worlds.

---

## 🧪 Testing

The following manual testing checklist can be used to verify the main frontend features.

| Test Case | Expected Result |
|---|---|
| Open `index.html` | Home screen loads successfully |
| Navigate between modules | Correct section appears |
| Explore an unlocked island | Island information is displayed |
| Explore a locked island | Unlock restriction is displayed |
| Upload a supported audio file | Audio file loads in the player |
| Play uploaded music | Audio plays successfully |
| Start the visualizer | Canvas animations react to audio |
| Change visual settings | Visual appearance updates |
| Complete a quest | XP and quest progress update |
| Refresh the browser | Locally saved progress is restored |

### Testing approach

- Manual functional testing.
- Browser compatibility testing.
- User interaction testing.
- Audio upload and playback testing.
- Local storage persistence testing.
- Responsive layout testing.

*The checklist describes expected behaviour and testing scenarios. It should not be interpreted as a claim that automated tests have been executed.*

---

## ⚠️ Current Limitations

SONORA is currently an educational frontend prototype.

- No backend or database integration.
- No user registration or login system.
- Progress is stored only in the current browser.
- Uploaded music is processed locally and is not uploaded to a server.
- Audio visualisation is based on frequency energy, not accurate beat detection.
- Community sharing and multiplayer are not implemented.
- Internet access is required to load externally hosted Google Fonts.

---

## 🔮 Future Enhancements

The project can be extended into a more advanced music adventure platform.

| Priority | Enhancement | Purpose |
|---|---|---|
| 1 | Animated character sprites | Make exploration more game-like |
| 2 | Real rhythm challenges | Introduce beat-matching gameplay |
| 3 | More musical islands | Expand the exploration experience |
| 4 | Collectible badges | Improve rewards and achievements |
| 5 | Advanced visualizer editor | Add more creative controls |
| 6 | Backend integration | Support accounts and cloud saves |
| 7 | AI music recommendations | Suggest songs and genres |
| 8 | Community features | Share and explore user creations |

---

## 🎓 Learning Outcomes

Building SONORA provides practical experience in:

- Frontend web development.
- JavaScript event handling and application logic.
- HTML5 Canvas animation.
- Browser audio processing using the Web Audio API.
- CSS animations and responsive layouts.
- Local browser storage.
- Interactive game mechanics and progression.
- Git and GitHub project management.

---

## 👩‍💻 Author

**Bhanusri Manukonda**

B.Tech — Computer Science and Engineering

Interested in software development, frontend engineering, JavaScript and interactive web applications.

<p>
  <a href="https://github.com/bhanusri-manukonda">
    <img src="https://img.shields.io/badge/GitHub-View%20Profile-181717?style=for-the-badge&logo=github" alt="GitHub Profile">
  </a>
</p>

---

<p align="center">
  <strong>🌌 SONORA — The Living Music Universe</strong>
  <br>
  <em>Don't Just Listen. Explore It. Play It. Create It.</em>
</p>

<p align="center">
  Made with creativity, music and code.
</p>
