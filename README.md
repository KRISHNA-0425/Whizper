# Whizper AI ChatApp

Whizper AI ChatApp is a full-stack, real-time messaging application powered by the MERN stack with integrated AI capabilities using the Gemini API. This app allows users to chat in real-time, upload images, and interact with an AI chatbot seamlessly.

## 🚀 Features

- **Real-Time Messaging**: Instant messaging powered by Socket.io.
- **AI Chatbot Integration**: Chat seamlessly with an AI model via Google's Gemini API.
- **User Authentication**: Secure authentication using JSON Web Tokens (JWT) and Bcrypt.js.
- **Image Sharing**: Support for uploading and sharing images in chats via Cloudinary.
- **Security**: Robust API protection and rate limiting using Arcjet.
- **Email Notifications**: Integrated email functionalities powered by Resend.
- **Modern UI**: Fully responsive and beautiful UI built with React, Tailwind CSS, and DaisyUI.
- **State Management**: Efficient application state handling using Zustand.
- **Rich Text Options**: Support for emojis via Emoji Picker React.

## 💻 Tech Stack

### Frontend
- **Framework**: React 19 (via Vite)
- **Styling**: Tailwind CSS, DaisyUI, Styled Components
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Real-Time Client**: Socket.io-client
- **Icons & UI Extras**: Lucide React, React Icons, Emoji Picker React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Real-Time Server**: Socket.io
- **AI API**: @google/genai
- **Authentication**: JWT, bcryptjs
- **File Uploads/Storage**: Cloudinary
- **Emails**: Resend
- **Security**: @arcjet/node, cors, cookie-parser

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- Accounts for [Cloudinary](https://cloudinary.com/), [Resend](https://resend.com/), [Google AI Studio (Gemini)](https://aistudio.google.com/), and [Arcjet](https://arcjet.com/).

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/KRISHNA-0425/Whizper-AI-ChatApp.git
   cd Whizper-AI-ChatApp
   ```

2. **Setup Backend:**
   - Navigate to the Backend folder:
     ```bash
     cd Backend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Create a `.env` file in the `Backend` directory and add the following required environment variables:
     ```env
     PORT=5000
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
     CLOUDINARY_API_KEY=your_cloudinary_api_key
     CLOUDINARY_API_SECRET=your_cloudinary_api_secret
     RESEND_API_KEY=your_resend_api_key
     GEMINI_API_KEY=your_gemini_api_key
     ARCJET_KEY=your_arcjet_key
     ```
   - Start the backend development server:
     ```bash
     npm run dev
     ```

3. **Setup Frontend:**
   - Open a new terminal and navigate to the Frontend folder:
     ```bash
     cd Frontend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the frontend development server:
     ```bash
     npm run dev
     ```

## 📁 Project Structure

```text
Whizper-AI-ChatApp/
├── Backend/               # Express + Socket.io Server
│   ├── src/               # Controllers, Models, Routes, Middleware, etc.
│   └── package.json       # Backend Dependencies
└── Frontend/              # React (Vite) Application
    ├── src/               # React Components, Pages, Stores, etc.
    ├── public/            # Static Assets
    └── package.json       # Frontend Dependencies
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
