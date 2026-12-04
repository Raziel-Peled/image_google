Smart Image Analyzer - Gemini AI 👁️

A Hebrew-language web application for analyzing images and answering custom visual questions using Google Gemini AI (`gemini-4-hydrogen`), optimized for both desktop and mobile devices.

## ✨ Key Features
* **General Image Analysis & Custom Q&A:** Upload any image to receive a detailed Hebrew description, or type a specific question (e.g., text translation, object identification) for a targeted answer.
* **Automatic Client-Side Image Compression:** Automatically resizes and compresses large photos via HTML5 Canvas before uploading, ensuring compatibility with Netlify Functions' 6MB payload limit and fast mobile performance.
* **One-Tap Copy & WhatsApp Sharing:** Copy the AI analysis directly to the clipboard or share both the compressed image and the analysis text together via the native Web Share API (with automatic fallback to WhatsApp Web on desktop).
* **Quick Reset Workflow:** Clear the selected image, question, and results in a single click to start a new scan cleanly.
* **Secure Serverless Architecture:** Powered by a Netlify Cloud Function (`netlify/functions/analyze.js`) so the API key stays protected on the server side and is never exposed to the browser.
* **Full RTL Interface:** Clean right-to-left Hebrew layout with live image preview and loading state controls.