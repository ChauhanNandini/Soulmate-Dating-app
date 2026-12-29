# Soulmate: Dating & Friendship Platform
Individual student project for adults aged 18+. "Find your person. Build your connection."

**Stack:** React + Vite, Material UI, Redux Toolkit, React Router v6, Firebase (Auth, Firestore, Storage), Three.js.
**Planned roles:** Member (default), Moderator, Admin.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and add your Firebase web app config.
3. In Firebase: enable Email/Password, create Firestore, publish `firebase/firestore.rules`.
4. `npm run dev`

## Status against the project documentation (day-wise plan)
| Stage | State |
|---|---|
| 1 Setup | Done |
| 2 Authentication | Register, login, logout, password reset, protected routes. Not tested on Firebase |
| 3 Profile | Created at registration. Editing and photos still to do |
| 4 Discovery | Demo data only |
| 5 Dating | Like, pass, mutual match. Not tested on Firebase |
| 6 Friendship | Send, accept, decline, cancel. Not tested on Firebase |
| 7 Chat and notifications | Real-time chat. Read state and notifications still to do |
| 8 Safety and verification | To do |
| 9 Date planner and video | Planner is a local demo. Video to do |
| 10 Admin and deployment | Placeholder pages, **not secured**. Deployment to do |

## Differences from the documented design
- Chat messages live in `matches/{id}/messages` (documentation: `chats`).
- Dating, chat and registration call Firebase from the page; move these into thunks and services (friendship already follows this).
- Routes `/setup-profile`, `/chat/:chatId`, `/call/:callId` and `/unauthorized` are not built.

## Data
`users` (private: email, date of birth), `profiles`, `likes`, `friendRequests`, `matches` and `messages`.
