<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/3240cfe5-9d5b-4681-9e19-37d0605c9bed

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally and deploy it to the web.

View your app in AI Studio: https://ai.studio/apps/3240cfe5-9d5b-4681-9e19-37d0605c9bed

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key.
3. Run the app:
   `npm run dev`

## Deploy to Netlify

To ensure a smooth automated deployment and avoid routing issues (like 404 errors):

1. **Create a `netlify.toml` file:** Add this to the root of your project to define your build settings. 
2. **Push to GitHub:** Commit your project in VS Code and push it to a new repository.
3. **Import to Netlify:** - In your Netlify dashboard, click **Add new site** > **Import an existing project**.
   - Connect to GitHub and select your new repository.
4. **Set Environment Variables:** - In the Netlify deployment setup screen, find the environment variables section.
   - Add a new variable named `GEMINI_API_KEY` and paste your actual API key as the value (do not upload your `.env.local` file to GitHub).
5. **Deploy:** Click **Deploy site**.
