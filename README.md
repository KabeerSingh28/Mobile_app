# Notes App 📝 — React Native & Expo Go

A clean, modern, and intuitive mobile Notes Application built with **React Native** and **Expo SDK 58**. Developed as an academic mobile application development project adhering to clean component architecture, modular storage helpers, and beginner-friendly JavaScript patterns.

Compatible out-of-the-box with **Expo Go** on Android and iOS devices.

---

## 🎯 Project Objectives

1. Build a fully functional, attractive personal notes management app.
2. Demonstrate core React Native components (`View`, `Text`, `FlatList`, `TextInput`, `TouchableOpacity`, `Modal`, `ScrollView`, `Alert`, `Share`, `StatusBar`).
3. Maintain persistent local state across app restarts using `@react-native-async-storage/async-storage`.
4. Provide multi-screen navigation using `@react-navigation/native-stack`.
5. Integrate native mobile capabilities through React Native's built-in `Share` API.
6. Provide an easy-to-understand codebase suitable for college viva defense and faculty demonstration.

---

## 📱 Key Features

### 1. Home Screen & Note Explorer
- **Card-based Layout:** Displays note title, preview snippet (2 lines), category badge, custom color theme, and last modified date.
- **Search Bar:** Real-time instant search matching note titles and contents.
- **Category Filter Chips:** Filter notes by `All`, `General`, `Study`, `Work`, `Personal`, and `Ideas`.
- **Note Pinning (📌):** Pin important notes to permanently stay at the top of the list.
- **Sorting Options:** Sort notes dynamically by **Newest First**, **Oldest First**, or **Alphabetical (A-Z)**.
- **Active Summary Banner:** Displays active count (e.g., `3 of 5 notes • 📌 1`) and an instant `Reset` button when filters are active.
- **Empty State Graphics:** Friendly placeholders when no notes exist or when search yields zero matches.
- **Floating Action Button (FAB):** Convenient `+` button to quickly compose notes.

### 2. Note Creation (Add Note)
- Clean input interface for note title (max 100 characters) and multiline body content.
- Visual **Color Theme Picker** (White, Yellow, Blue, Green, Purple, Rose) for custom card styling.
- Interactive category selector.
- Live **Word & Character Counters** (`words • chars`) and character limit warning indicators.
- Strict input validation guards (prevents blank or whitespace-only notes).

### 3. Note Reader Modal (Full-Screen Preview)
- Tap any note card to open a slide-up reader view.
- Displays full formatted text with comfortable reading typography and line height.
- Quick action buttons to **Share** via phone apps or immediately jump into **Edit** mode.

### 4. Note Editing & Updating
- Pre-populates selected note details, category, and color theme.
- Updates the modification timestamp (`updatedAt`) on save.
- Direct **Delete** and **Share** actions from within the edit view.

### 5. Safe Deletion & Storage Management
- Confirmation dialogs (`Alert.alert`) before deleting notes to prevent accidental data loss.
- **Notebook Options Menu (⚙️):**
  - **Restore Sample Notes:** One-tap reset to default college sample notes.
  - **Clear All Notes:** Safe wipe of local storage with confirmation guard.

### 6. Local Data Persistence (AsyncStorage)
- All notes are serialized as JSON and saved directly on the physical device disk under the key `@notes_app_data`.
- Notes persist reliably even when closing the app, force-stopping, or rebooting the phone.
- `useFocusEffect` hook ensures the home screen automatically re-syncs upon navigating back from Add or Edit screens.

### 7. Native Share Integration
- Uses React Native's native `Share.share()` module.
- Directly invokes Android/iOS native share sheets to send note contents via WhatsApp, Telegram, Gmail, SMS, or copy to clipboard.

---

## 🛠 Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React Native (0.88.1)** | Core mobile framework rendering genuine native UI |
| **Expo SDK (58.1.0)** | Tooling platform for zero-config running on Expo Go |
| **JavaScript (ES6+)** | Beginner-friendly, readable functional code |
| **React Navigation 7** | Native Stack Navigator transitions (`@react-navigation/native-stack`) |
| **AsyncStorage (2.2.0)** | Key-value local storage on device disk |
| **Safe Area Context** | Handles device notches and navigation bars |

---

## 📂 Folder Structure

```
Mob_app/
├── assets/                       # App icons, splash screens, and adaptive icons
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── EmptyState.js         # Placeholder for empty notebook / search
│   │   ├── NoteCard.js           # Note preview card with pin, category, and actions
│   │   └── NotePreviewModal.js   # Full-screen modal reader with quick share & edit
│   ├── constants/
│   │   └── theme.js              # Theme palette, category config, and pastel note colors
│   ├── screens/
│   │   ├── HomeScreen.js         # Note explorer, search, filter chips, sort & FAB
│   │   ├── AddNoteScreen.js       # Note creation form with color picker & stats
│   │   └── EditNoteScreen.js      # Note editor with delete, share & metadata
│   └── storage/
│       └── notesStorage.js       # AsyncStorage helper (CRUD, pin, reset, clear)
├── test/
│   └── runTests.js               # Automated unit test suite (16 tests)
├── App.js                        # Root entry point & Native Stack Navigator configuration
├── app.json                      # Expo application metadata & configuration
├── index.js                      # Expo root registration
├── package.json                  # Dependencies and npm scripts
└── README.md                     # Documentation, viva guide, and instructions
```

---

## 📲 How to Run with Expo Go (Android & iOS)

### Step 1: Install Expo Go on your Phone
- **Android:** Download **Expo Go** from the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent).
- **iOS:** Download **Expo Go** from the [Apple App Store](https://apps.apple.com/app/expo-go/id982107779).

### Step 2: Start the Development Server
In your terminal, navigate to the project directory and run:

```bash
cd /Users/kabeersingh/Desktop/Mob_app
npx expo start
```

### Step 3: Open the App on your Phone
1. Ensure your computer and mobile phone are connected to the **same Wi-Fi network** (or connect your computer to your phone's mobile hotspot).
2. **On Android:** Open the **Expo Go** app and tap **"Scan QR code"**. Point your camera at the QR code in the terminal.
3. **On iOS:** Open the native **Camera** app, scan the terminal QR code, and tap the prompt to open in Expo Go.
4. The JavaScript bundle will compile in a few seconds and the app will open directly on your phone!

---

## 🧪 Testing & Verification

### Running the Automated Test Suite
The project includes an automated test runner verifying storage CRUD operations, note pinning, sorting, search filtering, and input validation:

```bash
npm test
```

**Test Results:**
```
=======================================
🧪 Starting Notes App Automated Tests
=======================================

Test Suite 1: Storage Initialization
  ✓ Initial storage loads 2 sample notes
  ✓ First note is pinned by default

Test Suite 2: Create Note (addStoredNote)
  ✓ Notes count increases to 3
  ✓ New note is prepended to the top
  ✓ Custom color theme green is saved

Test Suite 3: Update Note (updateStoredNote)
  ✓ Note title successfully updated
  ✓ Note content successfully updated

Test Suite 4: Pinning (togglePinStoredNote)
  ✓ Note #3 pinned status is now true

Test Suite 5: Delete Note (deleteStoredNote)
  ✓ Notes count reduced back to 2
  ✓ Note #3 is completely deleted

Test Suite 6: Search & Category Filter
  ✓ Search for "viva" returns matching note #2
  ✓ Category filter "Study" returns 1 note

Test Suite 7: Note Sorting Logic
  ✓ Pinned note always stays first in sort
  ✓ Alpha note comes before Beta note

Test Suite 8: Input Validation Guards
  ✓ Whitespace-only title is identified as empty
  ✓ Valid title trimmed correctly

=======================================
📊 Test Results: 16 Passed, 0 Failed
=======================================
```

---

## 🗓 15-Commit Development Timeline (2-Day History)

| # | Commit Hash | Message / Milestone |
| :--- | :--- | :--- |
| **1** | `6f6f9da` | Initial React Native project setup with Expo |
| **2** | `049d188` | Create basic application structure and stack navigation |
| **3** | `55bb2ce` | Add AsyncStorage storage layer and NoteCard & EmptyState components |
| **4** | `22f2271` | Implement Add, Edit, Delete, Search, and Share features in screens |
| **5** | `9cf51ce` | Add comprehensive project documentation and college viva guide |
| **6** | `a348dab` | Add note pinning functionality to keep important notes at top |
| **7** | `6851da3` | Implement sorting options by newest, oldest, and alphabetical title |
| **8** | `09f17be` | Add real-time word and character counters to note editor |
| **9** | `b34f881` | Add pastel color themes for custom note card styling |
| **10** | `7a14bb5` | Add NotePreviewModal for full-screen note reading and quick actions |
| **11** | `81eb6b8` | Add storage management menu with sample notes restore and clear all option |
| **12** | `6f1b26e` | Add notes count summary banner with pinned statistics and instant filter reset |
| **13** | `06588b8` | Add input validation guards, whitespace trimming, and character limit warning indicators |
| **14** | `d922fbf` | Add automated test suite for AsyncStorage CRUD, pinning, sorting, and validation |
| **15** | `HEAD` | Final documentation, complete viva guide, and Expo Go testing checklist |

---

## 🎓 College Viva Preparation Guide

Be confident during your viva by preparing these straightforward answers:

### Q1: What is Expo Go and why did we choose it over bare React Native CLI?
> **Answer:** Expo Go is a sandboxed client application that runs React Native JavaScript code without requiring Xcode or Android Studio. It allows instantaneous over-the-air bundling and testing on physical mobile devices by scanning a QR code. Choosing Expo ensures zero native compilation overhead, predictable compatibility across devices, and beginner-friendly rapid development.

### Q2: How does data persistence work with `AsyncStorage`?
> **Answer:** `AsyncStorage` is an asynchronous, persistent key-value storage engine for React Native. Because it only accepts string values, we serialize our notes array using `JSON.stringify(notes)` before calling `AsyncStorage.setItem()`. When retrieving data, we read the raw string using `await AsyncStorage.getItem()` and deserialize it back into an active JavaScript array using `JSON.parse()`.

### Q3: Why do we use `useFocusEffect` instead of a regular `useEffect`?
> **Answer:** In stack navigation, when navigating from Screen A to Screen B and then pressing Back, Screen A is **not remounted**; it remains in the navigation stack. Therefore, a standard `useEffect` with an empty dependency array (`[]`) will not re-run. `useFocusEffect` runs every time the screen comes into active focus, guaranteeing that any newly created or edited notes immediately refresh on the Home screen.

### Q4: How does native Stack Navigation work?
> **Answer:** We use `@react-navigation/native-stack`. It models screen navigation as a LIFO stack (Last In, First Out). Navigating to a screen pushes it on top of the stack (`navigation.navigate('AddNote')`). Going back pops the current screen off the stack (`navigation.goBack()`). Screen parameters are passed cleanly through `route.params`.

### Q5: How is the native Share functionality implemented?
> **Answer:** We use the built-in `Share` module from `react-native`. Executing `Share.share({ title, message })` opens the mobile operating system's native share drawer (WhatsApp, Email, SMS, Clipboard, etc.) without requiring external third-party SDKs or native permissions.

### Q6: How does Note Pinning work?
> **Answer:** Each note object contains an `isPinned: boolean` property. When rendering the list in `HomeScreen.js`, the JavaScript `.sort()` comparator prioritizes notes where `isPinned === true`, placing them at the beginning of the list regardless of their creation timestamp.

---

## 👤 Author
- **Kabeer Singh** — [GitHub Repository](https://github.com/KabeerSingh28/Mobile_app)
