# Frontend Developer Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Works seamlessly across all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Fast Performance**: Built with Vite for lightning-fast development and builds
- **TypeScript**: Type-safe development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **SEO Friendly**: Optimized for search engines

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Heroicons (SVG)

## 📁 Project Structure

```
src/
├── main.tsx            # Application entry point
├── App.tsx             # Main app component
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills and technologies
│   ├── Projects.tsx    # Project showcase
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Site footer
├── assets/             # Static assets
├── hooks/              # Custom React hooks
├── pages/              # Page components (for future use)
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎨 Customization

### Personal Information

Update the following files to customize the portfolio:

1. **Hero Section**: Edit `src/components/Hero.tsx`

   - Change name, title, and description
   - Update social media links

2. **About Section**: Edit `src/components/About.tsx`

   - Update personal information and stats

3. **Skills Section**: Edit `src/components/Skills.tsx`

   - Modify skill levels and technologies

4. **Projects Section**: Edit `src/components/Projects.tsx`

   - Add your actual projects with descriptions and links

5. **Contact Section**: Edit `src/components/Contact.tsx`
   - Update contact information and social links

### Styling

- Colors: Modify Tailwind color classes in components
- Layout: Adjust spacing and sizing using Tailwind utilities
- Animations: Add custom animations in `src/style.css`

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/App.tsx`
3. Update the navigation in `src/components/Header.tsx`

## 📱 Sections

### Header

- Responsive navigation with smooth scrolling
- Mobile-friendly hamburger menu

### Hero

- Eye-catching introduction
- Call-to-action buttons
- Social media links

### About

- Personal information and background
- Key statistics
- Professional summary

### Skills

- Technical skills with progress bars
- Technology stack grid

### Projects

- Project showcase with descriptions
- Technology tags
- Live demo and GitHub links

### Contact

- Contact form with validation
- Contact information
- Social media links

### Footer

- Quick navigation links
- Social media icons
- Copyright information

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist/` folder to [Netlify](https://netlify.com)

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://your-username.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you have any questions or need help customizing this portfolio, feel free to reach out!

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
