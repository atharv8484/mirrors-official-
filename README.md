# Mirrors

## Description

Mirrors is a web application that helps users search and retrieve media files such as PDFs, images, videos, and audio through natural language.

## Why Mirrors?

Sometimes it becomes very difficult to find the right file among lots of videos and images. Searching for the right file can be time-consuming and frustrating. Mirrors solves this problem by allowing users to upload their media files to respective folders. When they need a file, they can simply search in natural language.

## Current Status

Currently supports only images but is designed to become a complete media search and storage platform in the future.

## Setup Guide

### Prerequisites

- Node.js and npm
- Git

### Installation

1.  **Clone the repository:**
    ```bash
    https://github.com/atharv-skyris/Mirrors-official.git
    cd 'mirrors-official (copy)'
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root directory of the project and add the following variables:

    ```
    GEMINI_API_KEY=your_gemini_api_key
    JWT_SECRET_KEY=your_jwt_secret_key
    PORT=3000
    QDRANT_URL=your_qdrant_url
    QDRANT_DB=your_qdrant_db_api_key
    ```

4.  **Run the application:**
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:3000`.

## Contributions

-   **Backend, Product design, and Planning:** Atharv Mahajan
-   **Frontend developed by AI**
