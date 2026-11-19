# PathPilot — AI Learning Companion

### Your Goals. Your Skills. Your Personalized Learning Path.

PathPilot is an AI-powered learning companion designed to help individuals plan their learning journey through personalized, structured, and goal-oriented roadmaps.

By combining Google Gemini AI with workflow automation, PathPilot transforms a user's learning goals, current skill level, available study time, and target duration into a personalized learning roadmap.

---

## Overview

Learning something new can be challenging without a clear direction. Learners often struggle to decide what to learn, where to start, and how to organize their study time.

PathPilot addresses this problem by generating personalized learning roadmaps based on individual learning preferences.

The platform combines AI-powered content generation, secure user authentication, database management, and automated email delivery into one workflow.

## Key Features

| Feature                        | Description                                                      |
| ------------------------------ | ---------------------------------------------------------------- |
| User Authentication            | Secure registration, login, and email verification               |
| Personalized Learning Input    | Collects skills, experience level, goals, and study availability |
| AI Roadmap Generation          | Generates structured learning plans using Google Gemini          |
| Database Management            | Stores user profiles, learning requests, and generated roadmaps  |
| Automated Email Delivery       | Sends generated roadmaps through an n8n workflow                 |
| Authenticated Backend Workflow | Validates Supabase access tokens before processing requests      |

## Technology Stack

**Frontend**

- HTML5
- CSS3
- JavaScript

**Backend & Database**

- Supabase Authentication
- Supabase PostgreSQL
- Row Level Security (RLS)

**Artificial Intelligence**

- Google Gemini API

**Automation & Integration**

- n8n Cloud
- Webhooks
- Gmail OAuth2

**Development Tools**

- Visual Studio Code
- Git
- GitHub
- VS Code Live Server

## System Architecture

```text
                 USER
                   |
                   v
          PATHPILOT FRONTEND
             HTML / CSS / JS
                   |
                   v
             SUPABASE AUTH
                   |
                   v
              N8N WEBHOOK
                   |
                   v
          ACCESS TOKEN VALIDATION
                   |
                   v
          USER PROFILE RETRIEVAL
                   |
                   v
          LEARNING REQUEST STORAGE
                   |
                   v
             GOOGLE GEMINI
                   |
                   v
          AI ROADMAP GENERATION
                   |
                   v
          SUPABASE ROADMAP STORAGE
                   |
                   v
             GMAIL AUTOMATION
                   |
                   v
             USER RECEIVES
             PERSONALIZED PLAN
```

## How It Works

1. **Account Creation:** Users register and verify their email through Supabase Authentication.
2. **Learning Preferences:** Users provide their skill, current knowledge level, learning goal, daily study hours, and target duration.
3. **Request Submission:** The frontend sends the authenticated request to an n8n webhook.
4. **Authentication Validation:** The workflow validates the Supabase access token.
5. **AI Processing:** Google Gemini processes the learning information and generates a structured roadmap.
6. **Database Storage:** The learning request and generated roadmap are stored in Supabase.
7. **Email Automation:** n8n sends the generated roadmap to the user's registered email.
8. **Response Delivery:** The generated roadmap is returned to the frontend.

## Database Design

PathPilot uses three primary PostgreSQL tables.

### `profiles`

Stores user profile information.

- `id`
- `full_name`
- `email`
- `created_at`

### `learning_requests`

Stores submitted learning preferences.

- `id`
- `user_id`
- `skill`
- `current_level`
- `learning_goal`
- `daily_hours`
- `target_duration`
- `created_at`

### `learning_roadmaps`

Stores AI-generated roadmap data.

- `id`
- `user_id`
- `request_id`
- `roadmap_data`
- `created_at`

**Data Protection:** Row Level Security (RLS) policies help ensure that users can access only their permitted records. Protected roadmap creation is handled through the backend workflow.

## Automation Workflow — n8n

The n8n workflow acts as the automation layer connecting the frontend, Supabase, Google Gemini, and Gmail.

Main workflow responsibilities:

- Webhook request handling
- Supabase access token validation
- User profile retrieval
- Learning request creation
- Gemini API integration
- AI response processing
- Roadmap database insertion
- Automated email delivery
- Webhook response handling

## Project Structure

```text
PathPilot-AI-Learning-Companion/
│
├── index.html
├── config.js
├── script.js
├── style.css
│
└── pages/
    ├── login.html
    ├── register.html
    └── roadmap.html
```

## Getting Started

### Prerequisites

- Visual Studio Code
- VS Code Live Server
- Supabase project
- n8n Cloud account
- Google Gemini API access
- Gmail account for email automation

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/nadiya758/PathPilot-AI-Learning-Companion.git
```

**2. Open the project**

```bash
cd PathPilot-AI-Learning-Companion
```

**3. Configure Supabase**

Set up the Supabase project, authentication, database tables, and RLS policies.

**4. Configure the frontend**

Update the required public Supabase configuration and n8n webhook URL in `config.js`.

**5. Configure n8n**

Set up the webhook workflow, Gemini integration, Supabase operations, and Gmail OAuth2 credentials.

**6. Run the application**

Open the project in VS Code and launch it using Live Server.

## Security Considerations

Security is an important part of PathPilot's architecture.

- Supabase RLS policies protect user-specific records.
- Supabase access tokens are validated in the backend workflow.
- Supabase Secret/Service Role keys must remain server-side.
- Gemini API keys and Gmail credentials must never be exposed in frontend code.
- Private credentials should not be committed to GitHub.

## Current Development Status

**Core implementation completed:**

- Supabase user authentication
- Email verification
- User profile storage
- Learning request submission
- Gemini-powered roadmap generation
- Roadmap storage in Supabase
- Automated roadmap email delivery

**Before public production release:**

- Complete security and authorization testing
- Mobile and cross-browser testing
- Production deployment
- Privacy Policy and Terms of Service
- Error handling and reliability improvements

## Future Roadmap

Planned improvements include:

- Personalized user dashboard
- Previous roadmap history
- Learning progress tracking
- AI-powered learning assistant
- Enhanced responsive user experience
- Production deployment
- Subscription and payment integration

## Repository

**GitHub:**  
https://github.com/nadiya758/PathPilot-AI-Learning-Companion

---

## About

**PathPilot — AI Learning Companion**

An AI automation project focused on making personalized learning more structured, accessible, and goal-oriented.

_Plan smarter. Learn better. Move forward with PathPilot._
