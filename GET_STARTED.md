# Getting Started with Celestial Compass

Welcome to Celestial Compass! This guide will walk you through the steps to get the application running on your local machine.

## Prerequisites

Before you begin, ensure you have the following:

- **A local development server:** This project uses modern JavaScript features (like `process.env`) and needs to be run through a development server like Vite, Parcel, or the one included with Create React App. Simply opening the `index.html` file in a browser will not work.
- **A Google Gemini API Key:** You can obtain one from [Google AI Studio](https://aistudio.google.com/app/apikey).

## Setup

1.  **Set Up Your API Key:**
    The application code in `services/geminiService.ts` expects your API key to be available as `process.env.API_KEY`. Your local development server needs to be configured to provide this environment variable to the application.

    A common way to do this is by creating a `.env` or `.env.local` file in the root of the project. The content should be:
    ```
    API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```
    *(Note: If you are using a tool like Vite, the variable might need to be prefixed, e.g., `VITE_API_KEY=...`, and the code in `geminiService.ts` updated accordingly to use `import.meta.env.VITE_API_KEY`.)*

2.  **Install Dependencies:**
    If this project had a `package.json`, you would run `npm install` here. Since it uses an import map in `index.html`, no explicit installation is needed for the frontend libraries as they are fetched from a CDN.

## Running the Application

1.  **Start the Development Server:**
    - From your terminal in the project's root directory, run the command that starts your local development server (e.g., `npm run dev`, `vite`, `npm start`). This command will depend on the server you have chosen.

2.  **Open in Browser:**
    - Your server will provide a local URL (e.g., `http://localhost:5173`).
    - Open this URL in your web browser to use the application.

## Analytics (Optional)

This application includes a placeholder for Google Analytics to help you understand user engagement.

### Setting Up Google Analytics

1.  **Get a Measurement ID:**
    - Go to your [Google Analytics](https://analytics.google.com/) account.
    - Create a new "Web" data stream for your application.
    - After creation, you will be provided with a **Measurement ID** that looks like `G-XXXXXXXXXX`.

2.  **Update `index.html`:**
    - Open the `index.html` file.
    - Find the Google Analytics script block near the end of the `<head>` section.
    - Replace the placeholder `GA_MEASUREMENT_ID_GOES_HERE` with your actual Measurement ID.

    ```html
    <!-- Before -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID_GOES_HERE"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'GA_MEASUREMENT_ID_GOES_HERE');
    </script>

    <!-- After -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-XXXXXXXXXX');
    </script>
    ```

3.  **Deploy:**
    - Once you save the change and deploy your application, Google Analytics will start collecting data.


## Project Structure

Here's a quick overview of the key files and directories:

-   `index.html`: The main entry point of the application. It loads the necessary scripts and styles.
-   `index.tsx`: The root of the React application.
-   `App.tsx`: The main application component that manages state and navigation between features.
-   `/components`: Contains all the reusable React components that make up the UI.
-   `/contexts`: Holds React Context providers, like `UserContext.tsx` for managing user data.
-   `/services`: Contains modules for interacting with external APIs (`geminiService.ts`) and handling business logic (`zodiacService.ts`, `gamificationService.ts`).
-   `/types.ts`: Defines the TypeScript types and interfaces used throughout the application.
-   `/constants.ts`: Stores static data like zodiac sign information, tarot cards, etc.