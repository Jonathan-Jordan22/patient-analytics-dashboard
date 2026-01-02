# Quick Start Guide

## Initial Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Click "Add app" → Web (</> icon)
4. Copy your Firebase configuration
5. Create `.env` file in project root:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc123
```

### 3. Enable Firestore

1. In Firebase Console, go to "Build" → "Firestore Database"
2. Click "Create database"
3. Start in **test mode** (for development)
4. Choose a location
5. Click "Enable"

### 4. Start Development Server
```bash
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Adding Sample Data

The dashboard will initially show empty states. To add sample data:

### Option 1: Through Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Copy and paste these commands one at a time:

```javascript
// Import functions (run once when page loads)
const { generateSamplePatients, generateSampleAppointments, generateSampleTestResults } = await import('./src/services/seedData.ts');

// Generate 10 sample patients
await generateSamplePatients(10);

// Generate 20 sample appointments
await generateSampleAppointments(20);

// Generate 15 test results
await generateSampleTestResults(15);
```

### Option 2: Add Temporary Button (Easier)

Add this to your App.tsx temporarily:

```tsx
// At top of file
import { generateSamplePatients, generateSampleAppointments, generateSampleTestResults } from './services/seedData';

// Inside component, add this button temporarily
<button 
  onClick={async () => {
    await generateSamplePatients(10);
    await generateSampleAppointments(20);
    await generateSampleTestResults(15);
    alert('Sample data added!');
  }}
  className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg"
>
  Seed Data
</button>
```

Click the button once, then remove it from your code.

---

## Firestore Security Rules (Important for Production)

Replace the default rules in Firebase Console with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Development: Allow all (NOT FOR PRODUCTION)
    match /{document=**} {
      allow read, write: if true;
    }
    
    // Production: Add authentication
    // match /{document=**} {
    //   allow read, write: if request.auth != null;
    // }
  }
}
```

⚠️ **Important**: The test mode rules expire after 30 days. Set up proper authentication before production use.

---

## Testing Features

### 1. Real-time Updates
- Open two browser windows side by side
- Add/modify data in Firebase Console
- Watch dashboard update automatically

### 2. Filtering
- Go to Patients/Appointments/Tests tab
- Use search bar to find specific records
- Filter by status or type
- Change sort order

### 3. Export Data
- Navigate to any data view
- Click "Export CSV" or "Export PDF"
- Check your Downloads folder

### 4. Charts
- Go to Overview tab
- View vitals trend (line chart)
- View appointment statistics (bar chart)
- View test status distribution (doughnut chart)

---

## Deployment to Vercel (5 minutes)

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Build Project
```bash
npm run build
```

### 3. Deploy
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? (press enter for default)
- Directory? `./` (press enter)
- Override settings? **N**

### 4. Add Environment Variables

After deployment:
1. Go to https://vercel.com/dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add each `VITE_FIREBASE_*` variable
5. Redeploy: `vercel --prod`

---

## Common Issues & Solutions

### Issue: "Firebase not configured"
**Solution**: Check `.env` file exists and has correct variables

### Issue: "No data appearing"
**Solution**: 
1. Verify Firestore is enabled in Firebase Console
2. Add sample data using methods above
3. Check browser console for errors

### Issue: "Permission denied"
**Solution**: Update Firestore security rules (see above)

### Issue: Build errors
**Solution**:
```bash
rm -rf node_modules
npm install
npm run build
```

### Issue: Charts not showing
**Solution**: Make sure sample data is added (charts need data to display)

---

## Project Structure Overview

```
src/
├── components/       # React UI components
├── config/          # Firebase configuration
├── hooks/           # Custom React hooks (real-time data)
├── services/        # Business logic (data seeding)
├── types/           # TypeScript definitions
├── utils/           # Helper functions (filters, export)
├── App.tsx          # Main application
└── main.tsx         # Entry point
```

---

## Development Tips

1. **Hot Module Replacement**: Save any file to see changes instantly
2. **TypeScript**: Use VS Code for best TypeScript support
3. **Tailwind IntelliSense**: Install Tailwind CSS IntelliSense extension
4. **Firebase Emulator**: Consider using Firebase emulators for local development

---

## Next Steps

1. ✅ Get the dashboard running locally
2. ✅ Add sample data
3. ✅ Test all features
4. 🎯 Customize styling and colors
5. 🎯 Add authentication (Firebase Auth)
6. 🎯 Deploy to Vercel
7. 🎯 Share with others!

---

## Support

If you run into issues:
1. Check Firebase Console for errors
2. Check browser DevTools console
3. Verify environment variables are set correctly
4. Review README.md for detailed documentation

Happy coding! 🚀
