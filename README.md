# 🌉 CulturalBridge - React Native Mobile Application

**Course**: Human-Computer Interaction  
**Academic Year**: 2025-2026

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Architecture](#architecture)
- [Navigation](#navigation)
- [Data Storage](#data-storage)
- [Design System](#design-system)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## 🎯 Overview

CulturalBridge is a mobile-first React Native (Expo) application designed to help international students in Turin connect with each other. Users can find emotional support through anonymous chat matching, discover and join local activities, explore communities of interest, and suggest in-person meetings with matched users. The app includes full light/dark mode support and stores all data locally.

## 🌟 Features

- **Anonymous Chat Matching**: Find immediate emotional support through instant anonymous connections
- **Activities**: Browse upcoming activities in Turin with search, filters (category, time), join/leave, and favorites
- **Communities**: Explore communities, view details (history, members, rules), join with welcome screen, group chats
- **"Let's Meet"**: Suggest in-person meetings with matched chat users
- **Persistent Messaging**: Chat and community messages saved locally with AsyncStorage
- **Notification System**: Badge counter and preferences (toggle in Settings)
- **Profile & Stats**: View joined activities, communities, chat count; pull-to-refresh
- **Settings**: Push notifications toggle, dark mode, account management, About
- **Responsive UI**: Unified blue palette, MaterialCommunityIcons, light/dark themes

## 🛠️ Tech Stack

### Mobile (React Native / Expo)
- **React Native** (0.81) – Cross-platform mobile framework
- **Expo** (~54) – Development platform, build tooling, Expo Go
- **React Navigation** – Bottom Tabs + Stack navigators
- **React Context API** – Theme and Notifications state
- **AsyncStorage** – Local persistence (joined items, chats, preferences)
- **expo-linear-gradient** – Gradients; **lottie-react-native** – Animations
- **MaterialCommunityIcons** – Icon library
- **StyleSheet** – Styling with responsive utilities (normalize, normalizeFont)

### Styling & Theming
- Unified blue color palette with semantic colors (success, warning, error)
- Full light/dark mode support
- Reusable components: ConfirmDialog, InfoDialog, Icons

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your iOS/Android device

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/CulturalBridge.git
cd CulturalBridge
```
> Replace `YOUR_USERNAME` with your GitHub username.

### 2. Install Dependencies
```bash
cd mobile
npm install
```

### 3. Start the Application
```bash
npm start
```
Expo Dev Tools will open. Use one of the following:

- **On device**: Scan the QR code with Expo Go (iOS/Android)
- **iOS Simulator**: Press `i` in the terminal (macOS only)
- **Android Emulator**: Press `a` in the terminal

### 4. Run on a Specific Platform (optional)
```bash
npm run android   # Android emulator / device
npm run ios       # iOS simulator / device (macOS only)
```

### 5. Access the Application
Open the app via Expo Go on your device, or in the iOS/Android simulator.

## 🏗️ Architecture

### App Architecture
```
mobile/
├── screens/           # App screens (Home, Activities, Chat, Communities, Profile, Settings)
├── components/        # Reusable components (ConfirmDialog, InfoDialog, Icons)
├── context/           # Theme and Notification context providers
├── hooks/             # Custom hooks (usePersistence)
├── data/              # JSON data (activities.json, communities.json)
├── utils/             # Responsive utilities (normalize, normalizeFont)
└── constants/         # Theme colors and constants
```

### Navigation Architecture
- **Bottom Tabs**: Home | Activities | Communities | Messages | Profile
- **Stacks**: Home → Support → Chat → ChatMatching → ChatConversation; Activities → Detail → Confirmation; Communities → Detail → Welcome → CommunityChat; Profile → Settings

## 📱 Navigation

### Bottom Tab Navigation
| Tab | Description |
|-----|-------------|
| **Home** | Dashboard with quick actions (Support, Activities, Communities), notifications |
| **Activities** | Browse, search, filter, and join activities |
| **Communities** | Explore and join communities |
| **Messages** | Conversations and new chat matching |
| **Profile** | Joined activities/communities, stats, settings |

### Screen Flow
- **Home** → Support → **Chat** → **ChatMatching** → **ChatConversation**
- **Home** → Activities → **ActivitiesList** → **ActivityDetail** → **ActivityConfirmation**
- **Home** → Communities → **CommunitiesList** → **CommunityDetail** → **CommunityWelcome** → **CommunityChat**
- **Profile** → **Settings**

## 📊 Data Storage

### Local Storage (AsyncStorage)
| Key | Description |
|-----|-------------|
| `joinedActivities` | Array of joined activity IDs |
| `joinedCommunities` | Array of joined community IDs |
| `chat_conversation_{id}` | Individual chat messages |
| `community_chat_{id}` | Community chat messages |
| `chat_match_data_{id}` | Match profile data |
| `meet_request_{id}` | Meet request data |
| `favoriteActivities` | Favorited activity IDs |
| `notifications` | Notification objects |
| `notificationsEnabled` | Boolean preference |
| `darkModeEnabled` | Boolean preference |

### JSON Data Files
- `mobile/data/activities.json` – Activity data
- `mobile/data/communities.json` – Community data

## 🎨 Design System

### Color Palette
- **Primary Blue** (`#2563EB`): Main brand, primary actions, categories
- **Deep Blue** (`#1E40AF`): Headers, navigation
- **Light Blue** (`#DBEAFE`, `#EFF6FF`): Backgrounds, chat surfaces
- **Success** (`#10B981`): Success states, "Let's Meet"
- **Warning** (`#F59E0B`): Location icons, favorites
- **Error** (`#DC2626`): Errors, destructive actions (Leave, Cancel)

### Components
- **ConfirmDialog**: Two-button confirmation dialogs
- **InfoDialog**: Single-button information dialogs
- **Icons**: MaterialCommunityIcons (replacing emojis)

### Responsive & Theming
- Responsive utilities for different screen sizes
- Theme-aware colors for light and dark modes

## 📂 Project Structure

```
CulturalBridge/
├── mobile/              # Main React Native (Expo) app
│   ├── screens/        # Home, Activities, Chat, Communities, Profile, Settings, etc.
│   ├── components/     # Dialogs, Icons
│   ├── context/        # Theme, Notifications
│   ├── hooks/          # usePersistence
│   ├── data/           # activities.json, communities.json
│   ├── utils/          # responsive.js
│   └── constants/      # theme.js
├── package-lock.json
└── README.md
```

## 🧪 Platform Support

| Platform | Support |
|----------|---------|
| **iOS** | ✅ Via Expo Go |
| **Android** | ✅ Via Expo Go |
| **Web** | ⚠️ Development/testing only |

## 🤝 Contributing

This is an academic project for the Human-Computer Interaction course. While contributions are not expected, feedback and suggestions are welcome.

## 📄 License

This project is created for educational purposes as part of the Human-Computer Interaction course at Politecnico di Torino.

## 👨‍💻 Author

**Shadmehr Rahmati** – Student ID: s337544  
Politecnico di Torino – Human-Computer Interaction  
Academic Year: 2025-2026

---

*Built with ❤️ using React Native, Expo, and modern mobile technologies*
