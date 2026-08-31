# Coins Store Frontend 🪙

A modern, fast, and responsive React-based user interface for a cryptocurrency/coins trading platform.

**Live URL:** https://frontend-jet-eight-43.vercel.app

## 📋 Description

Coins Store Frontend is a React application built with Vite that provides a seamless user experience for buying, selling, and managing cryptocurrency coins. It features a responsive design, secure authentication, real-time transaction tracking, and an intuitive admin dashboard.

## ✨ Features

- **User Authentication** - Secure login/registration with JWT tokens
- **Responsive Design** - Mobile-first approach for all devices
- **Package Browsing** - View and filter available coin packages
- **Secure Payments** - Integrated payment processing
- **Transaction History** - Track all user transactions
- **Real-time Updates** - Dynamic content updates without page reload
- **Admin Dashboard** - Comprehensive admin management panel
- **User Profiles** - Manage account settings and preferences
- **Contact System** - Submit inquiries and get support
- **Error Handling** - User-friendly error messages and notifications
- **Fast Performance** - Optimized with Vite for instant HMR

## 🛠️ Technology Stack

- **Frontend Framework** - React ^19.2.0
- **Build Tool** - Vite ^7.2.4
- **Routing** - React Router DOM ^7.11.0
- **HTTP Client** - Axios ^1.13.2
- **Linting** - ESLint ^9.39.1
- **Styling** - CSS3 with responsive design
- **Deployment** - Vercel
- **Development** - Hot Module Replacement (HMR) enabled

## 📁 Project Structure

```
coinsStoreFrontend/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── auth/           # Authentication components
│   │   ├── packages/       # Package display components
│   │   ├── payments/       # Payment components
│   │   ├── admin/          # Admin dashboard components
│   │   ├── navbar/         # Navigation bar
│   │   └── footer/         # Footer component
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Packages.jsx
│   │   ├── Transactions.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── NotFound.jsx
│   ├── services/           # API service calls
│   │   ├── api.js         # Axios instance configuration
│   │   ├── auth.js        # Authentication services
│   │   ├── packages.js    # Package services
│   │   ├── payments.js    # Payment services
│   │   └── transactions.js # Transaction services
│   ├── hooks/             # Custom React hooks
│   ├── context/           # React Context for state management
│   ├── utils/             # Utility functions
│   ├── styles/            # Global styles
│   ├── App.jsx            # Main App component
│   ├── main.jsx           # Application entry point
│   └── index.css           # Global CSS
├── public/                 # Static assets
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint configuration
├── vercel.json             # Vercel deployment config
├── package.json            # Project dependencies
└── .gitignore             # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/Reem-Yousef/coinsStoreFrontend.git
cd coinsStoreFrontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env.local` file in root directory:**
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Coins Store
VITE_APP_VERSION=1.0.0
```

### Running the Application

**Development mode** (with HMR):
```bash
npm run dev
```

The application will start on `http://localhost:5173`

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

**Run ESLint:**
```bash
npm run lint
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for secure authentication:

1. **Registration** - Users create accounts with email and password
2. **Login** - Credentials are validated against the backend
3. **Token Storage** - JWT tokens stored in localStorage/cookies
4. **Protected Routes** - Routes require valid authentication
5. **Auto-logout** - Sessions expire based on token expiration

### Login Flow:
```
1. User enters credentials
2. Request sent to /api/auth/login
3. Backend returns JWT token
4. Token stored in browser storage
5. Token included in all API requests
6. Auto-redirect to dashboard on success
```

## 📑 Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with overview |
| `/login` | Login | User login page |
| `/register` | Register | New user registration |
| `/packages` | Packages | Browse coin packages |
| `/transactions` | Transactions | View transaction history |
| `/admin` | AdminDashboard | Admin management panel |
| `/profile` | Profile | User profile settings |
| `/contact` | Contact | Submit inquiries |
| `*` | NotFound | 404 error page |

## 🛍️ Main Features Explained

### Package Browsing
- View all available coin packages
- Filter by price range and coin type
- Detailed package information
- Quick purchase options

### Payment Processing
- Integrated payment gateway
- Multiple payment methods
- Real-time payment status
- Order confirmation

### Transaction Management
- View complete transaction history
- Filter by date and status
- Download receipt/invoice
- Track coin balances

### Admin Dashboard
- User management
- Transaction monitoring
- Package configuration
- System analytics
- Report generation

## 🌐 API Integration

The frontend communicates with the backend via Axios:

```javascript
// Example API call
import { api } from './services/api';

// Get packages
const getPackages = async () => {
  const { data } = await api.get('/packages');
  return data;
};

// Post transaction
const createTransaction = async (packageId) => {
  const { data } = await api.post('/transactions', { packageId });
  return data;
};
```

### API Endpoints Connected:

**Authentication:**
- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`

**Packages:**
- `GET /api/packages`
- `GET /api/packages/:id`

**Transactions:**
- `GET /api/transactions`
- `POST /api/transactions`

**Payments:**
- `POST /api/payments/process`

**Admin:**
- `GET /api/admin/dashboard`
- `GET /api/admin/users`

## 🎨 Styling & Design

- **Responsive Design** - Mobile, tablet, and desktop layouts
- **CSS3 Features** - Flexbox, Grid, custom properties
- **Accessibility** - WCAG compliant markup
- **Performance** - Optimized CSS loading
- **Dark/Light Mode** - Theme support (if implemented)

## 🔌 Environment Variables

Create `.env.local` with:

```env
# API Configuration
VITE_API_URL=https://coins-store-backend.vercel.app/api

# App Configuration
VITE_APP_NAME=Coins Store
VITE_APP_VERSION=1.0.0

# Optional
VITE_LOG_LEVEL=debug
VITE_MAX_RETRIES=3
```

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🚢 Deployment

### Vercel Deployment

The project is configured for automatic Vercel deployment:

1. Connect GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

**Current Deployment:** https://frontend-jet-eight-43.vercel.app

### Build Configuration

The `vercel.json` file handles:
- Build command configuration
- Output directory setup
- Environment variable handling
- Routing configuration

## 🧪 Testing the Application

1. **Test Authentication:**
   - Create new account
   - Login with credentials
   - Verify token persistence
   - Test logout

2. **Test Packages:**
   - Browse all packages
   - Filter packages
   - View package details
   - Add to cart

3. **Test Transactions:**
   - Complete a purchase
   - Check transaction history
   - Verify transaction details
   - Download receipt

4. **Test Admin Panel:**
   - Access admin dashboard
   - View user management
   - Check transaction logs
   - Generate reports

## 🐛 Error Handling

The application handles:
- Network errors with retry logic
- Authentication failures with redirects
- Form validation errors
- API error responses
- User-friendly error messages

## 📱 Responsive Breakpoints

```css
Mobile:      < 480px
Tablet:      480px - 768px
Desktop:     768px - 1024px
Large:       1024px+
```

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Alt text for images

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow React best practices
- Use functional components with hooks
- Keep components small and reusable
- Add PropTypes or TypeScript types
- Write descriptive commit messages
- Test features before submitting PR

## 📚 Project Dependencies

### Production
- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Routing and navigation
- **axios** - HTTP client

### Development
- **vite** - Build tool and dev server
- **eslint** - Code linting
- **@vitejs/plugin-react** - Vite React plugin

## 🐛 Known Issues & Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 5174
```

### CORS Issues
- Ensure backend is running
- Check allowed origins in backend config
- Verify API URL in `.env.local`

### Authentication Errors
- Clear browser storage
- Check token expiration
- Verify credentials
- Check backend logs

## 🗺️ Roadmap

- [ ] TypeScript migration
- [ ] State management (Redux/Zustand)
- [ ] Unit testing (Vitest)
- [ ] E2E testing (Cypress)
- [ ] Dark mode theme
- [ ] Push notifications
- [ ] Progressive Web App (PWA)
- [ ] Advanced analytics
- [ ] Multi-language support (i18n)
- [ ] Mobile app version

## 📞 Support

For questions or issues:
- Create an issue on GitHub
- Check documentation in project
- Review backend API documentation
- Contact via support form

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Reem Yousef**
- GitHub: [@Reem-Yousef](https://github.com/Reem-Yousef)
- Repository: [coinsStoreFrontend](https://github.com/Reem-Yousef/coinsStoreFrontend)

## 🔗 Related Repositories

- **Backend:** [coinsStoreBackend](https://github.com/Reem-Yousef/coinsStoreBackend)
- **API URL:** https://coins-store-backend.vercel.app

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Vite Guide](https://vite.dev/)
- [React Router Docs](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [ESLint Guide](https://eslint.org/)
- [Vercel Deployment Docs](https://vercel.com/docs)

---

**Last Updated:** August 31, 2026

**Status:** ✅ Production Ready

**Happy Coding! 🚀**
