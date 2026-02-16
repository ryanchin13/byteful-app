# Byteful App

React Native (Expo) app for Byteful - food management, meal prepping, and health tracking.

## Prerequisites

- Node.js 20+ (LTS recommended). Run `nvm use` if using nvm.
- Expo Go on your iPhone or Android device for testing.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure Supabase** (optional until you need the backend)
   - Copy `.env.example` to `.env`
   - Create a project at [supabase.com](https://supabase.com)
   - Add your Project URL and anon key to `.env`

3. **WSL2 physical device testing**

   Follow the instructions in `../SETUP_WSL2.md` to configure networking and firewall.

## Development

```bash
npm start
```

Then scan the QR code with your iPhone Camera or Expo Go app. Ensure your phone and computer are on the same Wi-Fi.

- **Clear cache**: `npx expo start --clear`
- **Tunnel mode** (if LAN fails): `npx expo start --tunnel`

## Project Structure

- `app/` - Expo Router screens
- `components/` - Reusable components
- `lib/` - Supabase client and utilities
