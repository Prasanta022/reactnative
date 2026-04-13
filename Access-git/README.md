# React Native Expo Production App

A production-ready React Native mobile application built with Expo managed workflow, TypeScript, Redux Toolkit, and comprehensive authentication features.

## Features

✨ **Core Features**
- Complete authentication system with login screen
- Form validation with regex patterns (email, password, username)
- Field-level error messages for better UX
- Redux Toolkit for global state management
- Axios API client with request/response interceptors
- Expo Router for navigation
- React Native Paper for UI components
- Comprehensive unit tests with Jest

## Project Structure

```
├── app/                           # Expo Router app directory
│   ├── _layout.tsx               # Root layout with Redux and Paper providers
│   ├── login.tsx                 # Login route
│   ├── (tabs)/                   # Tabbed navigation routes
│   │   ├── _layout.tsx           # Tab navigation layout
│   │   ├── index.tsx             # Home screen route
│   │   └── explore.tsx           # Explore screen
│   └── modal.tsx                 # Modal screen
├── src/
│   ├── api/                      # API client and endpoints
│   │   ├── apiClient.ts          # Axios configuration with interceptors
│   │   └── authAPI.ts            # Authentication API calls
│   ├── screens/                  # Screen components
│   │   ├── LoginScreen.tsx       # Login form with validation
│   │   └── HomeScreen.tsx        # Home/dashboard screen
│   ├── store/                    # Redux store configuration
│   │   ├── store.ts              # Store configuration
│   │   └── slices/
│   │       └── authSlice.ts      # Authentication reducer and actions
│   ├── utils/                    # Utility functions
│   │   └── validation.ts         # Form validation utilities
│   ├── navigation/               # Navigation setup
│   │   └── RootNavigator.tsx     # Root navigation component
│   └── __tests__/                # Unit tests
│       ├── validation.test.ts    # Validation tests
│       ├── authSlice.test.ts     # Redux tests
│       └── apiClient.test.ts     # API client tests
├── assets/                       # Static assets (images, fonts)
├── components/                   # Reusable components
├── constants/                    # App constants
└── hooks/                        # Custom React hooks
```

## Tech Stack

- **React Native** 0.81.5 with Expo 54
- **TypeScript** 5.9.2 for type safety
- **Redux Toolkit** 2.11.2 for state management
- **React-Redux** 9.2.0 for React-Redux integration
- **Axios** 1.15.0 for API calls
- **React Native Paper** 5.15.0 for UI components
- **Expo Router** 6.0.23 for navigation
- **Jest** 30.3.0 for testing
- **Babel** for transpilation

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Expo CLI (if not already installed):**
   ```bash
   npm install -g expo-cli
   ```

## Running the App

### Development

Start the Expo development server:
```bash
npm start
```

This will display options to:
- Press `a` to open Android Emulator
- Press `i` to open iOS Simulator
- Press `w` to open web browser
- Press `j` to open debugger
- Press `r` to reload app (hot reload)

### Alternative platforms:
```bash
npm run android     # Start on Android emulator
npm run ios         # Start on iOS simulator  
npm run web         # Start on web
```

## Testing

### Run Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Generate Coverage Report
```bash
npm run test:coverage
```

## Building for Production

### Web Build
```bash
npm run web
```

### Android Build
```bash
eas build --platform android
```

### iOS Build
```bash
eas build --platform ios
```

## Authentication Flow

### Login Screen
- **Fields:** Username, Email, Password
- **Validation:**
  - Username: 3+ characters, alphanumeric with hyphens/underscores
  - Email: Valid email format (regex)
  - Password: 8+ chars, uppercase + lowercase + number + special char
- **Error Display:** Field-level error messages
- **State:** Redux-managed authentication state

### Home Screen
- **Features:** User profile display, logout functionality
- **Navigation:** Redirects to login on logout
- **Protected Route:** Only accessible when authenticated

## API Configuration

The Axios client is configured with:
- Base URL: `https://api.example.com` (update in `src/api/apiClient.ts`)
- Request Timeout: 10 seconds
- Request Interceptor: Adds auth token automatically
- Response Interceptor: Handles 401 errors

## Validation Rules

### Email
- Must match pattern: `[email]@[domain].[extension]`

### Password (Regex)
```
^(?=.*[a-z])        # lowercase letter
(?=.*[A-Z])        # uppercase letter
(?=.*\d)           # digit
(?=.*[@$!%*?&])    # special character
[A-Za-z\d@$!%*?&]{8,}  # 8+ characters
```

### Username
- Minimum 3 characters
- Alphanumeric, hyphens, and underscores only

## Redux State Structure

```typescript
{
  auth: {
    user: { id, username, email } | null,
    token: string | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    error: string | null
  }
}
```

## Available Redux Actions

```typescript
login(credentials)      // Login user
logout()               // Logout user
clearError()           // Clear error messages
```

## Unit Testing

The project includes comprehensive tests (48 total):

### Validation Tests
- Email validation (5 tests)
- Password validation (7 tests)
- Username validation (5 tests)

### Auth Slice Tests
- Initial state
- Login pending/fulfilled/rejected states
- Logout action
- Error handling

### API Client Tests
- Configuration validation
- Interceptor setup

Run tests with: `npm test`

## Linting

```bash
npm run lint
```

## Environment Variables

Create a `.env` file in the project root:
```
API_BASE_URL=https://your-api-endpoint.com
```

Update `src/api/apiClient.ts` to use environment variables.

## Project Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Start Android emulator |
| `npm run ios` | Start iOS simulator |
| `npm run web` | Start web development server |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run reset-project` | Reset project to clean state |

## Customization

### Change API Endpoint
Update `src/api/apiClient.ts`:
```typescript
const API_BASE_URL = 'https://your-api-endpoint.com';
```

### Add More Redux Slices
1. Create new file in `src/store/slices/`
2. Define slice with createSlice
3. Add to store in `src/store/store.ts`

### Add More Screens
1. Create component in `src/screens/`
2. Create route in `app/` directory
3. Update navigation in `app/_layout.tsx`

### Customize UI Theme
Update `constants/theme.ts` or use react-native-paper theming.

## Debugging

### React Native Debugger
- Press `j` in Expo CLI to open debugger

### Redux DevTools
- Redux state can be monitored via Redux DevTools extension

### Network Requests
- Monitor API calls in network tab of browser dev tools or Flipper for mobile

## Best Practices Applied

✅ Type-safe with TypeScript  
✅ Redux Toolkit for state management  
✅ Axios with interceptors for API calls  
✅ Comprehensive validation  
✅ Unit test coverage  
✅ Expo Router for navigation  
✅ Error handling and user feedback  
✅ Secure password requirements  
✅ Production-ready structure  

## License

MIT

## Support

For issues or questions:
1. Check the [Expo documentation](https://docs.expo.dev)
2. Check the [Redux documentation](https://redux.js.org)
3. Check the [React Native Paper documentation](https://callstack.github.io/react-native-paper/)
4. Check the [Axios documentation](https://axios-http.com/)
