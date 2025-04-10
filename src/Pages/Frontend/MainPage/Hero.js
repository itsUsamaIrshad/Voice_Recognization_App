import React, { useContext, useEffect, useState } from "react";
import SpeechRecognition,{ useSpeechRecognition  } from "react-speech-recognition";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { FaMicrophone, FaMicrophoneSlash, FaHistory, FaSave } from "react-icons/fa";
import {  BsClipboard } from "react-icons/bs";
import { GrPowerReset } from 'react-icons/gr';
import { AuthContext } from "../../../context/AuthContext";
import { doc, serverTimestamp, setDoc } from "firebase/firestore/lite";
import { firestore } from "../../../Config/firebase";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import './SpeechRecognitionApp.css'

const Hero = () => {
  const { white, user } = useContext(AuthContext);
  const [copied, setCopied] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [state, setState] = useState({ text: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Generate random ID
  window.getRandomId = () => Math.random().toString(36).slice(2);

  useEffect(() => {
    setState(prev => ({ ...prev, text: transcript }));
  }, [transcript]);

  const handleStartListening = () => {
    setIsListening(true);
    SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
  };

  const handleStopListening = () => {
    setIsListening(false);
    SpeechRecognition.stopListening();
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleChange = (e) => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const { text } = state;
    if (!text) {
      alert('Please speak or enter some text first');
      setIsProcessing(false);
      return;
    }

    const currentDate = new Date();
    const hours = currentDate.getHours();
    const minutes = currentDate.getMinutes();
    const seconds = currentDate.getSeconds();
    const ampm = hours >= 12 ? 'Pm' : 'Am';
    const Time = `${hours}:${minutes}:${seconds}:${ampm}`;

    const formData = {
      text,
      dateCreated: serverTimestamp(),
      id: window.getRandomId(),
      date: new Date().toLocaleDateString(),
      times: Time
    };

    try {
      await setDoc(doc(firestore, 'Text', formData.id), formData);
      alert('Text successfully saved');
      resetTranscript();
    } catch (error) {
      alert('Error saving text: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="browser-not-supported">
        <h3>Browser Compatibility Issue</h3>
        <p>Your browser doesn't support speech recognition. Please try Chrome or Edge.</p>
      </div>
    );
  }

  return (
    <div className={`speech-app ${white ? 'dark-mode' : 'light-mode'}`}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container"
      >
        <h1 className="app-title">
          Speech to Text Converter
        </h1>

        {/* Desktop Layout */}
        <div className="desktop-layout">
          <div className="control-panel">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`control-btn ${isListening ? 'active' : ''}`}
              onClick={isListening ? handleStopListening : handleStartListening}
            >
              {isListening ? (
                <>
                  <FaMicrophoneSlash /> Stop Listening
                </>
              ) : (
                <>
                  <FaMicrophone /> Start Listening
                </>
              )}
            </motion.button>

            <div className="action-buttons">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="action-btn save-btn"
                onClick={handleSubmit}
                disabled={isProcessing}
              >
                <FaSave /> {isProcessing ? 'Saving...' : 'Save Text'}
              </motion.button>

              <Link to="/history" className="action-btn history-btn">
                <FaHistory /> History
              </Link>

              <CopyToClipboard text={transcript} onCopy={handleCopy}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="action-btn copy-btn"
                >
                  <BsClipboard /> {copied ? 'Copied!' : 'Copy Text'}
                </motion.button>
              </CopyToClipboard>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="action-btn reset-btn"
                onClick={resetTranscript}
              >
                <GrPowerReset /> Reset
              </motion.button>
            </div>
          </div>

          <div className="transcript-panel">
            <div className="microphone-indicator">
              <div className={`pulse-ring ${isListening ? 'listening' : ''}`}>
                {isListening ? (
                  <FaMicrophone className="active-mic" />
                ) : (
                  <FaMicrophoneSlash className="inactive-mic" />
                )}
              </div>
            </div>

            <div className="transcript-container">
              <textarea
                name="text"
                className="hidden-textarea"
                value={state.text}
                onChange={handleChange}
                aria-hidden="true"
              />
              <div className="transcript-text">
                {transcript || <p className="placeholder">Your transcribed text will appear here...</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="mobile-layout">
          <div className="mobile-controls">
            <button
              className={`mobile-mic-btn ${isListening ? 'active' : ''}`}
              onClick={isListening ? handleStopListening : handleStartListening}
            >
              {isListening ? <FaMicrophone /> : <FaMicrophoneSlash />}
            </button>

            <div className="mobile-transcript">
              {transcript || <p className="placeholder">Speak to see text here...</p>}
            </div>

            <button className="mobile-reset-btn" onClick={resetTranscript}>
              <GrPowerReset />
            </button>
          </div>

          <div className="mobile-actions">
            <button className="mobile-action-btn" onClick={handleSubmit}>
              <FaSave /> Save
            </button>
            <Link to="/history" className="mobile-action-btn">
              <FaHistory /> History
            </Link>
            <CopyToClipboard text={transcript} onCopy={handleCopy}>
              <button className="mobile-action-btn">
                <BsClipboard /> Copy
              </button>
            </CopyToClipboard>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;