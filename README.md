# Smart Agriculture Ecosystem Platform

A comprehensive, full-stack platform designed to assist farmers and agricultural stakeholders with intelligent crop planning and disease detection. The system leverages a modern web architecture combined with AI-powered features.

Project Structure

This project is divided into three main components:

1. Frontend
Tech Stack: React 19, Vite, React Router, Lucide React
Description: A modern, responsive user interface built with React. It provides an intuitive dashboard for users to interact with the platform, request crop plans, and upload images for disease detection.

2. Backend
Tech Stack: Node.js, Express, MongoDB (Mongoose), JWT, Multer
Description: The core API gateway and business logic server. It handles user authentication (JWT/bcrypt), file uploads (Multer), and communicates with the database for user and data management.

3. AI Backend
Tech Stack: Python, FastAPI, Pydantic
Description: A dedicated Python microservice handling AI and machine learning tasks. It exposes the following endpoints:
Crop Planning: Suggests optimal crops, estimated yields, and profit projections based on soil type, location, land size, and budget. Also generates a detailed step-by-step crop management plan.
Disease Detection: Analyzes uploaded crop images to detect diseases and returns treatment recommendations, fertilizer suggestions, and precautions.

Features

Intelligent Crop Recommendation: Receive personalized crop suggestions and comprehensive 9-stage management plans.
Disease Identification: Upload photos of plant leaves to identify diseases and get immediate treatment and fertilizer recommendations.
Secure Access: JWT-based authentication ensuring secure access to platform features.
Modular Architecture: Clean separation of frontend, core backend API, and a Python-based AI processing layer.