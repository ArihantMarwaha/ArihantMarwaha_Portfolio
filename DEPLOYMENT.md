# Arihant Marwaha - Portfolio Website

A modern, performant portfolio website built with React, Vite, and Tailwind CSS, showcasing iOS development projects and experience.

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see your site.

### Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment to GitHub Pages

This portfolio is configured to deploy to GitHub Pages. There are two deployment methods:

### Option 1: Automated Deployment with GitHub Actions (Recommended)

The repository includes a GitHub Actions workflow that automatically builds and deploys your site when you push to the `main` branch.

**Setup Steps:**

1. Go to your repository Settings → Pages
2. Under "Build and deployment", select Source: **GitHub Actions**
3. Push your changes to the `main` branch
4. The workflow will automatically build and deploy your site

Your site will be available at: `https://ArihantMarwaha.github.io/ArihantMarwaha_Portfolio/`

### Option 2: Manual Deployment with gh-pages

If you prefer manual deployment:

```bash
# Build and deploy to gh-pages branch
npm run deploy
```

**Note:** For this method, make sure GitHub Pages is configured to deploy from the `gh-pages` branch in your repository settings.

## 🔧 Configuration

### Vite Configuration

The `vite.config.js` is configured with the correct base path for GitHub Pages:

```javascript
base: "/ArihantMarwaha_Portfolio/"
```

This ensures all assets load correctly when deployed to `https://ArihantMarwaha.github.io/ArihantMarwaha_Portfolio/`.

### Troubleshooting Blank Page

If you see a blank white page after deployment:

1. **Check the base path**: Ensure `vite.config.js` has `base: "/ArihantMarwaha_Portfolio/"`
2. **Verify GitHub Pages source**: Make sure it's set to either "GitHub Actions" or "gh-pages branch" depending on your deployment method
3. **Rebuild and redeploy**: Run `npm run build` and `npm run deploy` (or push to trigger Actions)
4. **Check browser console**: Open DevTools and look for 404 errors on asset files

## 🛠️ Built With

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## 📝 Customization

To customize the portfolio:

1. Edit content in `src/App.jsx` (projects, skills, metrics)
2. Modify styling in `src/index.css` or via Tailwind classes
3. Update metadata in `index.html` (title, description, etc.)

## 🏗️ Project Structure

```
ArihantMarwaha_Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── public/                      # Static assets
├── src/
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
└── package.json                # Dependencies and scripts
```

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by Arihant Marwaha
