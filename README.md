# Patient Analytics Dashboard

A real-time healthcare analytics dashboard built with React, TypeScript, and Firebase. This application displays patient metrics, appointments, test results, and provides real-time data updates with interactive visualizations.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Patient+Analytics+Dashboard)

## 🚀 Features

- **Real-time Data Updates**: Live synchronization with Firebase Firestore
- **Interactive Dashboards**: Visual representations of patient vitals, appointments, and test results
- **Advanced Filtering & Sorting**: Filter by status, type, and search across all data
- **Data Export**: Export data to CSV and PDF formats
- **Responsive Design**: Fully responsive UI built with TailwindCSS
- **Type Safety**: Full TypeScript implementation for robust code

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: TailwindCSS 4
- **Charts**: Chart.js, React-ChartJS-2
- **Backend/Database**: Firebase Firestore
- **Build Tool**: Vite
- **Export**: jsPDF, jsPDF-AutoTable

## 📋 Prerequisites

- Node.js 18+ and npm
- Firebase account and project setup
- Git

## 🔧 Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd patient-analytics-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Firebase Configuration

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Get your Firebase configuration
4. Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### 4. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📊 Seeding Sample Data

To populate your Firebase database with sample data, open the browser console and run:

```javascript
// Import the seed functions (you'll need to expose them in your app)
await generateSamplePatients(10);
await generateSampleAppointments(20);
await generateSampleTestResults(15);
```

Or create a temporary button in your app that calls these functions.

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── StatCard.tsx
│   ├── PatientList.tsx
│   ├── AppointmentList.tsx
│   ├── TestResultList.tsx
│   ├── FilterBar.tsx
│   ├── ExportButtons.tsx
│   └── Charts/
├── config/             # Configuration files
│   └── firebase.ts
├── hooks/              # Custom React hooks
│   └── useFirebase.ts
├── services/           # Service layer
│   └── seedData.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── filters.ts
│   └── exportData.ts
├── App.tsx             # Main application component
└── main.tsx           # Application entry point
```

## 🎯 Key Features Explained

### Real-time Updates
The dashboard uses Firebase Firestore's real-time listeners to automatically update data without page refreshes.

### Interactive Charts
- **Vitals Chart**: Line chart showing patient vital trends over time
- **Appointment Chart**: Bar chart displaying appointment statistics
- **Test Status Chart**: Doughnut chart showing test result distribution

### Filtering & Sorting
- Search by patient name, provider, or test name
- Filter by status (scheduled, completed, pending, etc.)
- Filter by type (appointment type, test type)
- Sort by date, name, or status in ascending/descending order

### Data Export
- **CSV Export**: Export filtered data to CSV for spreadsheet analysis
- **PDF Export**: Generate formatted PDF reports with tables

## 🚢 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
npm run build
vercel
```

3. Add environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add all `VITE_FIREBASE_*` variables

### Deploy to Other Platforms

The app is a standard React SPA and can be deployed to:
- Netlify
- Firebase Hosting
- AWS Amplify
- GitHub Pages

Build command: `npm run build`
Output directory: `dist`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Security Notes

- Never commit `.env` file to version control
- Use Firebase Security Rules to protect your database
- Implement authentication for production use
- Validate all user inputs

## 🎨 Customization

### Styling
The app uses TailwindCSS. Modify `tailwind.config.js` for theme customization.

### Charts
Chart configurations are in the component files. Customize colors, scales, and options in:
- `VitalsChart.tsx`
- `AppointmentChart.tsx`
- `TestStatusChart.tsx`

### Data Models
Type definitions are in `src/types/index.ts`. Modify as needed for your use case.

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify environment variables are set correctly
- Check Firebase project settings
- Ensure Firestore is enabled

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`

## 📄 License

MIT

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- React Team for the amazing framework
- Firebase for real-time database
- Chart.js for beautiful visualizations
- TailwindCSS for styling utilities

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
