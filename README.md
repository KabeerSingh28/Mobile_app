# Notes App 📝

A clean, modern, and easy-to-use mobile Notes Application built with **React Native** and **Expo**. This project was created as a college mobile application development assignment, following clean architecture, modular components, and beginner-friendly coding practices.

---

## 📱 Features

1. **Home Screen (Note Listing)**
   - Displays all saved notes with card layout.
   - Shows note title, preview description snippet, category tag, and timestamp.
   - Search bar to filter notes instantly by keywords in title or content.
   - Category filter chips (`All`, `General`, `Study`, `Work`, `Personal`, `Ideas`).
   - Clean empty state with quick action when no notes exist.
   - Floating Action Button (FAB) `+` to easily create a new note.

2. **Add Note**
   - Clean form to input note title and detailed content.
   - Category tag selection to categorize notes.
   - Input validation (prevents empty notes).
   - Saves directly to local persistent storage.

3. **Edit Note**
   - Tap any note card to open and edit existing details.
   - Pre-fills current title, content, and category.
   - Real-time timestamp updates for last modified date.
   - Option to share or delete directly from the edit view.

4. **Delete Note**
   - Delete notes directly from the home card or edit screen.
   - Includes a native confirmation dialog (`Alert.alert`) to prevent accidental deletion.

5. **Local Persistent Storage**
   - Powered by `@react-native-async-storage/async-storage`.
   - Notes remain safely stored on the device even after closing or restarting the app.

6. **Native Device Share API**
   - Uses React Native's native `Share` API.
   - Allows users to share their notes directly to messaging apps (WhatsApp, Telegram), Email, SMS, or copy to clipboard.

7. **Stack Navigation**
   - Seamless native stack navigation between screens using `@react-navigation/native-stack`.

---

## 🛠 Technologies Used

- **Framework:** React Native (v0.88)
- **Tooling / Platform:** Expo SDK (v58)
- **Navigation:** `@react-navigation/native` & `@react-navigation/native-stack`
- **Local Storage:** `@react-native-async-storage/async-storage`
- **Safe Area:** `react-native-safe-area-context`
- **Screen Management:** `react-native-screens`
- **Language:** JavaScript (ES6+ / React Hooks)

---

## 📂 Folder Structure

```
Mob_app/
├── assets/                 # App icons, adaptive icons, and splash images
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── EmptyState.js   # Friendly empty/no-results placeholder
│   │   └── NoteCard.js     # Card component displaying note preview & actions
│   ├── constants/
│   │   └── theme.js        # Color palette, categories, and typography
│   ├── screens/
│   │   ├── HomeScreen.js   # Main screen listing notes, search, and filters
│   │   ├── AddNoteScreen.js # Screen for creating and saving a new note
│   │   └── EditNoteScreen.js # Screen for editing, updating, and deleting notes
│   └── storage/
│       └── notesStorage.js # AsyncStorage CRUD helper functions
├── App.js                  # Root application entry & Stack Navigator setup
├── app.json                # Expo configuration file
├── index.js                # Expo root component registration
├── package.json            # Dependencies and npm scripts
└── README.md               # Project documentation & viva guide
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or newer recommended)
- npm or yarn
- Expo Go app on your physical mobile phone (iOS or Android) OR an emulator/simulator.

### Step-by-Step Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/KabeerSingh28/Mobile_app.git
   cd Mobile_app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

4. **Run on your device:**
   - **Physical Device:** Open **Expo Go** on Android or the **Camera** on iOS and scan the QR code displayed in the terminal.
   - **Android Emulator:** Press `a` in the terminal.
   - **iOS Simulator (Mac only):** Press `i` in the terminal.
   - **Web Browser:** Press `w` in the terminal.

---

## 💡 How the Application Works

1. **Component Architecture:**
   - The app uses functional React components and React hooks (`useState`, `useEffect`, `useCallback`, `useFocusEffect`).
   - `App.js` wraps the app in `SafeAreaProvider` and sets up `NavigationContainer` with a `Stack.Navigator`.

2. **Data Flow & State Management:**
   - Data is stored locally on the user's device using `AsyncStorage` under the key `@notes_app_data`.
   - `notesStorage.js` contains modular asynchronous functions:
     - `getStoredNotes()`: Reads and parses notes from disk.
     - `addStoredNote(noteData)`: Prepends a new note with a unique timestamp ID and writes back to disk.
     - `updateStoredNote(updatedNote)`: Locates the note by ID, updates its content and modification timestamp, and saves.
     - `deleteStoredNote(noteId)`: Filters out the note by ID and saves the updated list.
   - When returning to the `HomeScreen`, `useFocusEffect` automatically reloads the stored notes to ensure the list reflects the latest additions or edits.

3. **Native Sharing:**
   - Uses `Share.share({ title, message })` from `react-native` to invoke the device's native sharing sheet without external third-party SDKs.

---

## 🎓 College Viva Preparation Guide

Here are simple, straightforward answers to questions the examiner may ask during your viva:

### Q1: What is React Native and how does it work?
> **Answer:** React Native is an open-source framework created by Meta that allows developers to build native mobile applications for iOS and Android using JavaScript and React. Instead of rendering HTML in a WebView, it bridges JavaScript code to render genuine native platform UI components (like `UIView` on iOS and `android.view.View` on Android).

### Q2: What is the difference between `useState` and `AsyncStorage`?
> **Answer:** 
> - `useState` stores data in memory while the app is active. When the user closes the app or restarts the phone, all state in memory is wiped.
> - `AsyncStorage` is an asynchronous, unencrypted, persistent key-value storage system for React Native. It writes data directly to the device's storage disk, meaning notes remain saved across app restarts and device reboots.

### Q3: Why do we use `JSON.stringify()` and `JSON.parse()` with `AsyncStorage`?
> **Answer:** `AsyncStorage` only accepts and stores data as strings. To save a JavaScript array of objects (our notes), we must convert it into a string using `JSON.stringify()`. When we read the data back from storage, we use `JSON.parse()` to turn the string back into a JavaScript array of objects.

### Q4: How does navigation work in this project?
> **Answer:** We used **React Navigation Stack** (`@react-navigation/native-stack`). A stack navigator provides a way for the app to transition between screens where each new screen is placed on top of a stack (like a deck of cards). We navigate forward using `navigation.navigate('ScreenName', { params })` and go back using `navigation.goBack()`.

### Q5: How is the native Share functionality implemented?
> **Answer:** We used the built-in `Share` module from `react-native`. Calling `Share.share({ title, message })` triggers the operating system's native share drawer (such as WhatsApp, Mail, Messages, or AirDrop) without requiring any third-party library.

### Q6: What lifecycle hook ensures the Home screen updates after a note is added or edited?
> **Answer:** We use `useFocusEffect` from `@react-navigation/native`. Unlike a standard `useEffect` with an empty dependency array (which only runs when the component mounts once), `useFocusEffect` executes whenever the screen comes into active focus, refreshing the notes list automatically upon returning from the Add or Edit screens.

---

## 👤 Author
- **Kabeer Singh** — [GitHub Profile](https://github.com/KabeerSingh28)
