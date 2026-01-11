# Speech to Text App

A real-time speech-to-text application built with React and Vite, using the native Web Speech API.

## Features

- 🎙️ **Real-time Transcription**: Converts speech to text instantly.
- ⏯️ **Start/Stop Control**: Easy toggle to manage listening state.
- 📋 **Copy to Clipboard**: Quick copy functionality for transcribed text.
- 🌐 **Browser Support Detection**: Automatically checks for Web Speech API compatibility.

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **API**: Web Speech API (`SpeechRecognition`)
- **Styling**: CSS

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd speech-to-text
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## Browser Support

This app relies on the **Web Speech API**, which is currently supported in:
- Google Chrome
- Safari
- Microsoft Edge
- Opera

*Note: Firefox currently does not support the Web Speech API by default.*
