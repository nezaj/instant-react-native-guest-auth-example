# Guest Auth Persistence Test

A minimal React Native app to show InstantDB guest authentication for React
Native.

## Relevant Code

### Guest Auth Sign In (`app/index.tsx`)

```tsx
// Sign in as guest - creates a new guest user with an ID but no email
db.auth.signInAsGuest();

// Check auth state using the useAuth hook
const { isLoading, error, user } = db.useAuth();

// Guest users have no email, so we can check:
const isGuest = !user.email;

// Sign out
db.auth.signOut();
```

### Database Initialization (`lib/db.ts`)

```tsx
import { init } from "@instantdb/react-native";
import schema from "../instant.schema";

export const db = init({
  appId: process.env.EXPO_PUBLIC_INSTANT_APP_ID!,
  schema,
});
```

## How to Test Persistence

1. Run the app and tap "Sign in as Guest"
2. Note the User ID displayed
3. Completely close/kill the app
4. Reopen the app
5. If the same User ID appears automatically, guest auth is persisting correctly

## Getting Started

Instructions for running this project after cloning.

### 1. Install dependencies

```bash
pnpm install
```

### 2. Login to Instant

```bash
pnpx instant-cli login
```

This opens a browser to authenticate with your Instant account.

### 3. Create a new Instant app

```bash
pnpx instant-cli init-without-files --title "RN Guest Auth Example"
```

This outputs your `APP_ID` and `ADMIN_TOKEN`. Save these for the next step.

### 4. Set up environment variables

Create a `.env` file:

```bash
EXPO_PUBLIC_INSTANT_APP_ID=<your-app-id>
INSTANT_APP_ADMIN_TOKEN=<your-admin-token>
```

### 5. Push the schema

```bash
pnpx instant-cli push schema
```

This pushes the schema defined in `instant.schema.ts` to your new app.

### 6. Run the dev server

```bash
pnpm dev
```

