# Focus Study Planner

A personal productivity web app designed to help users plan, track, and optimize their study sessions. It combines session tracking, focus analytics, and interactive features to improve concentration and encourage healthy study habits.

## Features

### 1. Session Tracking
- Users can log their study sessions.
- Tracks **task name**, **focus level**, **mood**, and **stress**.
- Stores session data on a backend server (Flask API).

### 2. Focus Analytics
- Interactive charts using **Recharts** to visualize focus, mood, and stress trends over time.
- Helps users identify patterns in their productivity.

### 3. Questionnaire (Planned)
- A questionnaire pops up on first use to gather user preferences.
- Can later be used to tailor session suggestions, focus timings, and breaks.

### 4. Minimalist UI
- Clean, modern design with subtle accent colors.
- Responsive layout for desktop and mobile.
- Inspired by Apple Store aesthetics (soft colors, modern tables, and charts).

### 5. Backend
- Built with **Flask**.
- REST API endpoints for storing and retrieving sessions and user preferences.
- Handles CORS for easy frontend-backend communication.

### 6. Future Features
- **Study Break Buddy AI**: Automatically manages study/break timers for tasks.
- Prompts user feedback during breaks for mood/focus/stress.
- Suggests optimal break timing based on previous session data.
- Possibly integrates iPhone or other device activity data to personalize focus schedules.

## Technologies Used
- **Frontend:** React, Recharts
- **Backend:** Flask, Python
- **State Management:** React hooks (`useState`, `useEffect`)
- **Styling:** CSS (minimalist, pastel-inspired)
- **Storage:** Local storage (for questionnaire completion), Flask backend for session data

## Installation

1. Clone the repository:
```bash
git clone <your-github-repo-url>
cd Focus_Study_Planner
