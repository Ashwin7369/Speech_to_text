import { useState, useEffect } from 'react'
import useSpeechRecognition from './hooks/useSpeechRecognition'

function App() {
    const {
        transcript,
        isListening,
        startListening,
        stopListening,
        hasRecognitionSupport,
        clearTranscript
    } = useSpeechRecognition();

    const handleCopy = () => {
        navigator.clipboard.writeText(transcript);
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    if (!hasRecognitionSupport) {
        return (
            <div className="app-container">
                <h1>Speech to Text</h1>
                <p style={{ color: '#ef4444' }}>Your browser does not support Speech Recognition. Please use Chrome or Safari.</p>
            </div>
        )
    }

    return (
        <div className="app-container">
            <h1>Speech to Text</h1>

            <div className="status-text">
                {isListening ? "Listening..." : "Click microphone to start"}
            </div>

            <button
                className={`mic-button ${isListening ? 'listening' : ''}`}
                onClick={toggleListening}
                aria-label={isListening ? "Stop listening" : "Start listening"}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                </svg>
            </button>

            <div className="transcript-area">
                {transcript || <span className="placeholder">Speech text will appear here...</span>}
            </div>

            <div className="controls">
                <button className="action-btn" onClick={handleCopy} disabled={!transcript}>
                    Copy Text
                </button>
                <button className="action-btn" onClick={clearTranscript} disabled={!transcript}>
                    Clear
                </button>
            </div>
        </div>
    )
}

export default App
