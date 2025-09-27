# Portfolio Builder Platform

A comprehensive web application that allows users to create stunning professional portfolios with ease. Built with Next.js, Tailwind CSS, shadcn/ui, Framer Motion, and Supabase.

## 🚀 Features

- **Multiple Templates**: Choose from Modern, Minimal, and Creative portfolio templates
- **Video Integration**: Embed YouTube and Vimeo videos to showcase your projects
- **Form Validation**: Comprehensive form validation with video URL checking
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Preview**: Preview templates before selecting them
- **Database Storage**: User data stored securely in Supabase
- **Dynamic Routing**: Each portfolio gets its own unique URL
- **Smooth Animations**: Beautiful animations powered by Framer Motion

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui with Radix UI primitives
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account (free tier works)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agency_portfoliyo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.local` and update with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase database**
   - Create a new Supabase project
   - Run the SQL commands from `database-schema.sql` in your Supabase SQL editor
   - This will create the `user_profiles` table with proper RLS policies

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### For Users
1. **Home Page**: Overview of the platform and its features
2. **Templates**: Browse and preview available portfolio templates
3. **Build Portfolio**: 
   - Step 1: Choose a template
   - Step 2: Fill in your details (name, bio, skills, projects, etc.)
   - Step 3: Review and generate your portfolio
4. **View Portfolio**: Access your generated portfolio at `/portfolio/[your-slug]`

### Video Integration Guidelines
- **Supported Platforms**: YouTube, Vimeo
- **Performance**: Raw video files (Google Drive, Dropbox) are discouraged for performance reasons
- **Recommendation**: Upload videos to YouTube or Vimeo first, then use those URLs

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── build/             # Portfolio builder flow
│   ├── contact/           # Contact page
│   ├── portfolio/         # Dynamic portfolio routes
│   │   ├── [slug]/        # Individual portfolio pages
│   │   └── demo/          # Demo portfolio
│   ├── templates/         # Templates showcase
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js           # Home page
├── components/            # Reusable components
│   ├── templates/         # Portfolio templates
│   │   ├── ModernTemplate.jsx
│   │   ├── MinimalTemplate.jsx
│   │   └── CreativeTemplate.jsx
│   ├── ui/               # shadcn/ui components
│   ├── Navbar.jsx        # Navigation component
│   ├── TemplateSelector.jsx
│   └── UserForm.jsx      # Portfolio creation form
└── lib/                  # Utility functions
    ├── supabase.js       # Supabase client and helpers
    └── utils.js          # General utilities
```

## 🎨 Templates

### Modern Template
- Clean, professional design
- Gradient backgrounds
- Card-based layout
- Smooth animations

### Minimal Template
- Simple, elegant design
- Focus on content
- Subtle interactions
- Clean typography

### Creative Template
- Bold, artistic design
- Dynamic animations
- Colorful gradients
- Interactive elements

## 🔒 Database Schema

The application uses a single `user_profiles` table with the following structure:

- Basic info (name, bio, profile photo)
- Social media links (GitHub, LinkedIn, Twitter, etc.)
- Skills (JSON array)
- Projects with video demos (JSON array)
- Experience and education (JSON arrays)
- Template selection and portfolio settings

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel** (recommended)
   - Connect your GitHub repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy automatically on push to main branch

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues on GitHub
2. Create a new issue with detailed description
3. Contact us through the contact page

## 🎉 Demo

Visit the demo portfolio at `/portfolio/demo` to see the platform in action!
