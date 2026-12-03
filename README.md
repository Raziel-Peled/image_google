# Smart Image Analyzer - Gemini AI 👁️

A Hebrew-language web application for analyzing and describing images using Google Gemini AI (`gemini-4-hydrogen`), optimized for both desktop and mobile devices.

## ✨ Key Features
* **Hebrew Image Analysis:** Upload an image and receive a detailed, clear, and natural description in Hebrew.
* **Automatic Client-Side Image Compression:** Automatically resizes and compresses large images (such as mobile camera photos) via HTML5 Canvas before uploading, ensuring compatibility with Netlify Functions' 6MB payload limit and fast response times.
* **Secure Serverless Architecture:** Uses a Netlify Cloud Function (`netlify/functions/analyze.js`) so the API key stays protected on the server side and is never exposed to the browser.
* **Full RTL Interface:** Clean right-to-left layout with image preview and button locking during processing.
