AI Image Generator 

A full-stack web application that generates stunning images from text prompts using AI. Built with a React frontend and Node.js backend, deployed on Vercel.

## 🚀 Live Demo

🔗 [ai-image-generator-fawn-gamma.vercel.app](https://ai-image-generator-fawn-gamma.vercel.app)

  Features:
  
-  Generate images from natural language text prompts
- Fast and responsive React-based UI
-  RESTful Node.js backend for AI API integration
-  Deployed and accessible via Vercel
-  Clean monorepo structure with separate Frontend and Backend folders

---

*Enter any text prompt and watch the AI bring your imagination to life!*

---

Project Structure:

AI-Image-Generator/
├── Backend/          # Node.js server & API integration
├── Frontend/         # React application
├── package.json      # Root scripts (runs both concurrently)
└── .gitignore

Tech Stack :
- Frontend  : React, Vite        
- Backend   : Node.js, Express  
- AI API    : Image Generation API 
- Deployment: Vercel             
- Dev Tools : Concurrently       


This uses `concurrently` to launch:
- **Backend** server (`cd Backend && npm run server`)
- **Frontend** dev server (`cd Frontend && npm run dev`)

The frontend will typically be available at `http://localhost:5173` and the backend at `http://localhost:5000` (or as configured).

Deployment:

This project is deployed on **Vercel**. To deploy your own version:

1. Fork this repository
2. Connect it to your [Vercel](https://vercel.com) account
3. Add your environment variables in the Vercel project settings
4. Deploy!

Contributing:

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

This project is open source. Feel free to use and modify it.

Made with ❤️ and AI
