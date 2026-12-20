# Individual project: Messenger

## Description:

Messenger is a real-time digital communication web application that allows you to stay in touch effortlessly. This project aims to create a convenient, intuitive, and customizable platform for instant messaging with important people in your personal life or business.

![Welcome](/public/img/readme/welcome.png)

## Features:

1. **Welcome Screen & Video Slider:**
   - Interactive welcome page with an auto-playing video carousel (`Slider`) and quick navigation to registration or login.
   - Personalized greeting screen with user avatar and automatic 3-second countdown redirect to chats after signing in.

![Welcome-user](/public/img/readme/welcome-user.png)

2. **User Registration:**
   - Account creation form with email, display name, and password fields.

![Registration](public/img//readme/registration.png)

- Real-time client-side form validation powered by `Formik` and `Yup`.

![Registration-variant](/public/img/readme/registration-variant.png)

3. **User Login & Session Persistence:**
   - Secure sign-in form with persistent sessions via HTTP cookies (`js-cookie`) and automatic token refresh.

![Login](/public/img/readme/login.png)

- Instant validation feedback for credentials before submission.

![Login-variant](/public/img/readme/login-variant.png)

4. **Contacts Sidebar & Real-Time Status:**
   - Searchable user list with instant filtering by name.
   - Live `online` / `offline` status indicators updated in real time via `Socket.IO` (`WebSocket`).
   - Unread message counters per contact and audio notification alerts (`/sounds/message.mp3`) for incoming messages.

![Sidebar](/public/img/readme/sidebar.png)

5. **Customizable Themes & Appearance:**
   - Personalize the interface in real time with settings saved in `localStorage`:
     - **Main / Sidebar color:** `Midnight Blue`, `Storm Gray`, `Zest Orange`, `Garnet Red`.
     - **Message color:** `Purple`, `Green`, `Yellow`, `Blue`.
     - **Interaction color:** `Pulse Red`, `Astral Purple`, `Lightning Yellow`, `Velocity Green`.
     - **Chat wallpaper:** 4 selectable background images.

![Themes](/public/img/readme/themes.png)

6. **Profile Management & Photo Upload:**
   - Update user profile details (name, email, password) and upload a custom avatar with live image preview via a modal form (`Cloudinary` integration).

![Modal](/public/img/readme/modal.png)

7. **Real-Time Messaging:**
   - Instant message delivery and live updates synchronized via `WebSocket`.

![Message](/public/img/readme/message.png)

8. **Editing & Deleting Messages:**
   - Inline message editing and deletion controls for sent messages with instant updates for both users.

![Message edit](/public/img/readme/message-edit.png)

9. **Adaptive Design:**
   - Responsive mobile-first layout (`ScreenSizeProvider` + CSS Grid + Tailwind CSS) that seamlessly switches between single-pane mobile navigation and split-screen tablet/desktop chat views.

## Stages of implementation:

1. **Interface design:**

   - Developing responsive layouts for welcome, authentication, sidebar, and chat pages.
   - Building a dynamic CSS custom property theme engine (`SASS` + `Tailwind CSS`) with animated gradient backgrounds.

2. **Functionality development:**

   - Integrating `REST API` (`Axios`) and `Socket.IO` (`WebSocket`) for real-time messaging, unread notifications, and live user statuses.
   - Implementing user authentication, cookie-based session persistence, and `Cloudinary` avatar uploads.
   - Adding real-time user search, sound notifications, and persistent theme customization.

3. **Testing:**

   - Conducting cross-device and real-time `WebSocket` synchronization tests across mobile, tablet, and desktop viewports.

4. **Launch and support:**
   - Deploying the `Next.js` production build and maintaining features based on user feedback.

## Advantages of using:

- Instant real-time messaging powered by `Socket.IO` (`WebSocket`).
- Live `online`/`offline` presence indicators and unread message badges with sound alerts.
- Deep visual personalization with selectable color themes and chat wallpapers.
- Easy message editing and deletion in real time.
- Profile customization with avatar upload and live preview.
- Responsive interface adapted for smartphones, tablets, and desktops.

## Technologies used:

1. **Programming languages:**

   - `TypeScript`
   - `JavaScript`

2. **Frameworks and Libraries:**

   - `Next.js 15` (`App Router`)
   - `React 19`
   - `Redux Toolkit` & `React Redux`
   - `Socket.IO Client`
   - `Formik` & `Yup`
   - `Axios`
   - `Tailwind CSS`
   - `SASS / SCSS`

3. **Databases & Storage:**

   - `MongoDB`
   - `Cloudinary` (avatar storage)

4. **API Integration:**

   - `WebSocket` (`Socket.IO`)
   - `REST API`
   - `SMTP`

5. **Safety:**

   - `HTTPS`
   - `JWT` & `js-cookie`
   - `bcrypt`

6. **Other technologies:**

   - `Git`
   - `LocalStorage` (theme persistence)

7. **Adaptability:**
   - `CSS Media Queries`
   - `CSS Grid` & `Flexbox`
   - `Tailwind CSS Utilities`

---

The project involves the creation of a convenient and secure real-time communication tool with avatar uploads, message editing, and instant chat access. The application provides strong security through encryption and token authentication, adaptive design across devices, live `WebSocket` updates, sound notifications, and flexible visual customization.
