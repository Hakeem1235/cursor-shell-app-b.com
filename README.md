# 🚀 B.Com Buddy Shell App

A modern, AI-powered learning platform shell application built with Next.js, TypeScript, and Tailwind CSS. This is the main orchestrator that integrates various micro-frontends for tutors, simulators, media, and content.

## ✨ Features

- **Modern Dark Theme**: AI Fiesta-inspired design with midnight-to-charcoal gradients
- **Responsive Design**: Mobile-first approach with smooth animations
- **Authentication System**: User login/signup with role-based access
- **Micro-Frontend Ready**: Module Federation setup for integrating external apps
- **Smooth Animations**: Framer Motion powered interactions
- **TypeScript**: Full type safety and modern development experience

## 🎨 Design System

### Color Palette
- **Background**: Midnight (#0F0F1F) → Charcoal (#181A24) → Gunmetal (#2E2F36)
- **Accents**: Neon Teal (#00FFD6), Electric Lime (#A8FF00), Deep Amber (#FF9800)
- **Text**: White (#FFFFFF) for headings, Light Gray (#CFCFCF) for body

### Typography
- **Headings**: Poppins Bold (modern, rounded, bold)
- **Body**: Inter Regular (clean, highly readable)

## 🏗️ Architecture

```
Shell App (This Repository)
├── Landing Page (Marketing)
├── Authentication (Login/Signup)
├── Navigation & Layout
├── Dashboard (After Login)
├── Micro-App Integration
└── Shared Services (Auth, Design System)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bcom-buddy-shell
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js 13+ App Router
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Landing page
│   ├── globals.css        # Global styles
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── dashboard/         # Main dashboard
│   ├── tutors/            # AI Tutors section
│   ├── simulators/        # Simulators section
│   ├── media/             # Media player
│   └── content/           # Content viewer
├── components/             # Reusable components
│   ├── ui/                # Base UI components
│   ├── navigation/        # Navigation components
│   ├── auth/              # Authentication components
│   └── micro-app-loader/  # Module Federation loader
├── lib/                   # Utility functions
│   ├── auth.ts            # Authentication logic
│   ├── api.ts             # API client
│   └── utils.ts           # Helper functions
└── styles/                # Additional styles
```

## 🔧 Configuration

### Module Federation
The app is configured to integrate with micro-frontends:
- **Tutor Apps**: AI-powered learning assistants
- **Simulator Apps**: Interactive learning tools
- **Media Apps**: Video/audio content players
- **Content Apps**: Document and resource viewers

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=B.Com Buddy
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Manual Deployment
1. Build the project: `npm run build`
2. Start production server: `npm run start`

## 🔗 Integration with Micro-Apps

This shell app is designed to integrate with:
- **Tutor Micro-Apps**: AI-powered learning assistants
- **Simulator Micro-Apps**: Interactive learning tools
- **Media Micro-Apps**: Content delivery systems
- **Content Micro-Apps**: Resource management

## 🎨 Customization

### Adding New Routes
1. Create new directory in `src/app/`
2. Add `page.tsx` file
3. Update navigation in `Navigation.tsx`

### Styling
- Use Tailwind CSS classes
- Custom colors defined in `tailwind.config.js`
- Global styles in `src/app/globals.css`

### Components
- Create reusable components in `src/components/`
- Follow the existing component structure
- Use TypeScript interfaces for props

## 🐛 Troubleshooting

### Common Issues

1. **Module Federation Errors**
   - Ensure all micro-apps are running
   - Check port configurations
   - Verify webpack configurations

2. **Styling Issues**
   - Clear browser cache
   - Restart development server
   - Check Tailwind CSS configuration

3. **Authentication Issues**
   - Check localStorage for auth tokens
   - Verify API endpoints
   - Check network requests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for B.Com students worldwide**
