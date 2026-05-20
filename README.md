# Infobd News - Mobile App

## Overview / সংক্ষিপ্ত বিবরণ

Native mobile app for [infobd.online](https://infobd.online) news portal built with React Native (Expo).

বাংলাদেশের অন্যতম জনপ্রিয় নিউজ পোর্টাল infobd.online-এর জন্য তৈরি নেটিভ মোবাইল অ্যাপ। React Native (Expo) দিয়ে তৈরি।

## Features / বৈশিষ্ট্য সমূহ

- Breaking news ticker / ব্রেকিং নিউজ টিকার
- Trending posts / ট্রেন্ডিং পোস্ট
- Category-based navigation / ক্যাটেগরি ভিত্তিক নেভিগেশন
- Gaming zone with reviews / গেমিং জোন
- eCommerce/Shop section / শপ সেকশন
- Dark mode / ডার্ক মোড
- Bengali + English / বাংলা + ইংরেজি
- Font size control / ফন্ট সাইজ কন্ট্রোল
- Push notifications / পুশ নোটিফিকেশন
- Social sharing / সোশ্যাল শেয়ার
- Like & Bookmark / লাইক ও বুকমার্ক
- Live search / লাইভ সার্চ
- Image zoom / ইমেজ জুম
- Wishlist & Compare / উইশলিস্ট ও তুলনা

## Screenshots / স্ক্রিনশট

> Screenshots will be added after first build / প্রথম বিল্ডের পর স্ক্রিনশট যোগ করা হবে

## Prerequisites / প্রয়োজনীয় সফটওয়্যার

- Node.js >= 18
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android) / Xcode (for iOS)
- Expo Go app on phone (for development testing)

## Installation / ইনস্টলেশন

```bash
# Clone the repository / রিপোজিটরি ক্লোন করুন
git clone <repo-url>
cd Website-for-build

# Install dependencies / ডিপেন্ডেন্সি ইনস্টল করুন
npm install

# Start the development server / ডেভেলপমেন্ট সার্ভার চালু করুন
npx expo start
```

### Running on device / ডিভাইসে চালানো

- **Android:** Scan QR code with Expo Go app or press `a` in terminal
- **iOS:** Scan QR code with Camera app or press `i` in terminal
- **Web (limited):** Press `w` in terminal

## Building for Production / প্রোডাকশন বিল্ড

```bash
# Install EAS CLI / EAS CLI ইনস্টল করুন
npm install -g eas-cli

# Login to Expo / এক্সপো-তে লগইন করুন
eas login

# Build for Android / অ্যান্ড্রয়েডের জন্য বিল্ড করুন
eas build --platform android --profile production

# Build for iOS / iOS-এর জন্য বিল্ড করুন
eas build --platform ios --profile production

# Build APK for testing / টেস্টিংয়ের জন্য APK বিল্ড করুন
eas build --platform android --profile preview
```

### Build Profiles / বিল্ড প্রোফাইল

| Profile | Use Case | Output |
|---------|----------|--------|
| `development` | Local dev with custom dev client | APK (Android) / Simulator (iOS) |
| `preview` | Internal testing | APK (Android) / IPA (iOS) |
| `production` | Store release | AAB (Android) / IPA (iOS) |

## WordPress API Requirements / ওয়ার্ডপ্রেস API প্রয়োজনীয়তা

The app connects to: `https://infobd.online/wp-json/wp/v2/`

### Required Endpoints / প্রয়োজনীয় এন্ডপয়েন্ট

| Endpoint | Purpose / উদ্দেশ্য |
|----------|-----------|
| `/wp/v2/posts` | News posts / নিউজ পোস্ট |
| `/wp/v2/categories` | Categories / ক্যাটেগরি |
| `/wp/v2/infobd_game` | Games / গেমস |
| `/wp/v2/infobd_product` | Products / প্রোডাক্ট |
| `/wp/v2/game_genre` | Game genres / গেম জনরা |
| `/wp/v2/product_cat` | Product categories / প্রোডাক্ট ক্যাটেগরি |
| `/wp/v2/media/{id}` | Media files / মিডিয়া ফাইল |
| `/wp/v2/users/{id}` | Author info / লেখকের তথ্য |

### Required Custom Meta Fields / কাস্টম মেটা ফিল্ড

- `_infobd_views` - Post view count
- `_infobd_likes` - Post like count
- `_infobd_breaking` - Breaking news flag
- `_infobd_trending` - Trending post flag
- `_product_price` - Product price (BDT)
- `_product_sale_price` - Product sale price
- `_product_sku` - Product SKU
- `_product_stock` - Stock status
- `_product_buy_url` - Purchase URL
- `_game_score` - Game review score (1-10)
- `_game_developer` - Game developer name
- `_game_release` - Game release date
- `_game_sysreq` - System requirements

### Required Plugin / প্রয়োজনীয় প্লাগইন

**Infobd Mega Plugin** - Exposes custom post types (games, products) and meta fields to the WordPress REST API.

## Push Notifications / পুশ নোটিফিকেশন

To enable push notifications:

1. Configure your Expo project with EAS (`eas credentials`)
2. For Android: Add FCM server key in Expo dashboard
3. For iOS: Upload APNs key in Expo dashboard
4. Use Expo Push Notification API to send notifications from your server

```bash
# Send test notification / টেস্ট নোটিফিকেশন পাঠান
curl -H "Content-Type: application/json" -X POST "https://exp.host/--/api/v2/push/send" -d '{
  "to": "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]",
  "title": "Breaking News",
  "body": "New article published!",
  "data": { "postId": 123 }
}'
```

## Customization / কাস্টমাইজেশন

| What to Change | File to Edit |
|----------------|--------------|
| API URL / API ঠিকানা | `src/constants/api.ts` |
| Colors / রং | `src/constants/theme.ts` |
| Translations / অনুবাদ | `src/i18n/bn.ts` and `src/i18n/en.ts` |
| App name/icon / অ্যাপ নাম/আইকন | `app.json` |
| Category colors / ক্যাটেগরি রং | `src/constants/colors.ts` |

## Folder Structure / ফোল্ডার স্ট্রাকচার

```
├── App.tsx                 # Root component / রুট কম্পোনেন্ট
├── app.json                # Expo configuration / এক্সপো কনফিগ
├── index.js                # Entry point / এন্ট্রি পয়েন্ট
├── eas.json                # EAS Build config / EAS বিল্ড কনফিগ
├── package.json            # Dependencies / ডিপেন্ডেন্সি
├── src/
│   ├── components/         # Reusable components / পুনর্ব্যবহারযোগ্য কম্পোনেন্ট
│   │   ├── common/         # Shared (LoadingSpinner, ErrorView, ImageZoom, etc.)
│   │   ├── gaming/         # Gaming zone components / গেমিং কম্পোনেন্ট
│   │   ├── news/           # News components / নিউজ কম্পোনেন্ট
│   │   └── shop/           # Shop components / শপ কম্পোনেন্ট
│   ├── constants/          # Theme, API, Colors / থিম, API, রং
│   ├── contexts/           # React contexts (Theme, Language, FontSize)
│   ├── hooks/              # Custom hooks / কাস্টম হুকস
│   ├── i18n/               # Translations (Bengali, English) / অনুবাদ
│   ├── navigation/         # Navigation setup / নেভিগেশন সেটআপ
│   ├── screens/            # All app screens / সব স্ক্রিন
│   ├── services/           # API, Storage, Notifications / সার্ভিস
│   ├── types/              # TypeScript interfaces / টাইপস্ক্রিপ্ট ইন্টারফেস
│   └── utils/              # Helpers, HTML renderer config / ইউটিলিটি
```

## Development / ডেভেলপমেন্ট

```bash
# Start with clear cache / ক্যাশ ক্লিয়ার করে শুরু করুন
npx expo start --clear

# Run on Android emulator / অ্যান্ড্রয়েড এমুলেটরে চালান
npx expo run:android

# Run on iOS simulator / iOS সিমুলেটরে চালান
npx expo run:ios

# Generate native projects / নেটিভ প্রজেক্ট জেনারেট করুন
npx expo prebuild
```

## Troubleshooting / সমস্যা সমাধান

| Issue | Solution |
|-------|----------|
| Metro bundler error | `npx expo start --clear` |
| Dependency conflict | Delete `node_modules` and `npm install` again |
| Android build fail | Ensure Java 17+ and Android SDK 34 |
| iOS build fail | Run `pod install` in `ios/` directory |
| Push notification not working | Check EAS credentials and permissions |

## License / লাইসেন্স

GPL v2 or later

---

Built with React Native + Expo for [infobd.online](https://infobd.online)
