
# MeetMind AI
## Product Vision and Technical Architecture

**Product:** MeetMind AI
**Tagline:** Your meetings. Your memory. Your next move.
**Version:** 1.0
**Status:** Development — Phase 0 completed

---

## 1. Product Vision

MeetMind AI is an AI-powered meeting intelligence platform designed to help individuals and teams capture, understand, organize, and act on information discussed during meetings.

The platform should work toward supporting Zoom, Google Meet, Microsoft Teams, and other meeting platforms through their official APIs and authorized integrations.

MeetMind AI is more than a transcription tool. It should understand meeting context, remember decisions, identify unresolved discussions, and help users take meaningful next steps.

## 2. Core Objectives

- Record or upload meeting audio and video.
- Convert speech into searchable transcripts.
- Generate AI-powered summaries and notes.
- Identify decisions, commitments, and tasks.
- Track unresolved discussions.
- Search information across meetings.
- Answer questions using meeting evidence.
- Connect related meetings, people, topics, and projects.
- Detect possible conflicts between decisions.
- Support individual users and organizations.

## 3. Signature Differentiators

### 3.1 Meeting Memory Graph

Connect related information across meetings:

- People
- Meetings
- Projects
- Topics
- Decisions
- Tasks
- Commitments

The system should help users understand how conversations and decisions evolve over time.

### 3.2 Decision Conflict Detector

Identify possible contradictions between earlier and newer decisions.

For every possible conflict, show:

- Previous decision
- New decision
- Why they may conflict
- Evidence from both meetings
- Transcript timestamps
- Confidence indicator

Users must be able to:

- Confirm conflict
- Mark as not a conflict
- Review later

AI must never treat an uncertain conflict as a confirmed fact.

### 3.3 Unresolved Discussion Detector

Identify:

- Questions without answers
- Postponed discussions
- Decisions awaiting approval
- Tasks without clear ownership
- Topics requiring follow-up

Users should be able to review and mark issues as resolved.

## 4. Main Application Modules

1. Dashboard
2. My Meetings
3. Live Meetings
4. Meeting History
5. AI Notes
6. Decisions and Tasks
7. Meeting Memory
8. Ask Meeting AI
9. Analytics
10. Integrations
11. Settings

The three signature differentiators must be visible in the main application experience.

## 5. User and Organization Management

### Authentication

- Sign up
- Login and logout
- Forgot and reset password
- Email verification
- Google authentication
- Remember me
- Protected routes
- Profile management
- Change password
- Account deletion

### Organization Management

- Create organization
- Invite members
- Admin and member roles
- Permission management
- Secure meeting sharing

A new user should automatically receive a personal organization.

## 6. Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query

### Backend

- Python
- FastAPI
- SQLAlchemy
- Alembic
- Pydantic

### Database and Infrastructure

- PostgreSQL
- pgvector
- Redis
- Celery
- Docker Compose

### Artificial Intelligence

- Claude API for language-model tasks
- OpenAI Whisper API for speech-to-text
- BAAI/bge-m3 for local multilingual embeddings
- pyannote.audio for speaker diarization

### Storage and Processing

- Local disk storage initially
- S3-compatible storage in a later phase
- FFmpeg for media processing

## 7. High-Level Architecture

Frontend (React)
       |
       v
Backend API (FastAPI)
       |
       +---- Authentication
       |
       +---- Meeting Management
       |
       +---- Transcription
       |
       +---- AI Intelligence
       |
       +---- Search and RAG
       |
       +---- Memory and Decisions
       |
       v
PostgreSQL + pgvector

Supporting services:

- Redis for caching and job coordination
- Celery for background processing
- Claude for language-model tasks
- Whisper for speech recognition
- BGE-M3 for embeddings

## 8. AI Processing Pipeline

1. User uploads or records a meeting.
2. Validate file and user permissions.
3. Store media securely.
4. Extract and prepare audio using FFmpeg.
5. Split large audio into manageable chunks.
6. Transcribe audio using Whisper.
7. Align transcript timestamps.
8. Identify speakers using diarization.
9. Generate summaries and meeting notes.
10. Extract decisions, tasks, and unresolved discussions.
11. Generate embeddings.
12. Store searchable meeting information.
13. Make results available through the dashboard.

Every important AI-generated conclusion should link to supporting transcript evidence and timestamps.

## 9. Theme and User Experience

The application must support:

- Light Mode
- Dark Mode
- System Default

Remember the user's theme preference between sessions.

Additional UX requirements:

- Responsive desktop, tablet, and mobile layouts
- Interactive dashboard
- Search and filtering
- Charts and activity feeds
- Loading skeletons
- Empty states
- Confirmation dialogs
- Toast notifications
- Keyboard accessibility
- Accessible typography and colors
- Subtle animations

## 10. Security and Privacy

- Hash passwords securely.
- Keep secrets in environment variables.
- Never commit .env files or API keys.
- Validate uploaded files.
- Enforce organization-level data access.
- Protect meeting transcripts and recordings.
- Require appropriate recording consent.
- Treat transcript content as untrusted input.
- Protect AI workflows against prompt injection.
- Support account deletion and data export in the production release.

## 11. Development Roadmap

### MVP

**Phase 0 — Foundation**
- Development environment
- Docker Compose
- PostgreSQL and pgvector
- Redis
- FastAPI foundation
- Health checks
- Alembic migrations
- Initial tests

**Phase 1 — Accounts and Upload**
- Authentication
- User profiles
- Audio and video upload
- Consent and deletion basics

**Phase 2 — Transcription**
- Whisper integration
- Audio chunking
- Background jobs
- Usage tracking

**Phase 3 — Core Intelligence**
- Meeting summaries
- AI notes
- Evidence-linked conclusions

**Phase 4 — Speaker Intelligence**
- Speaker diarization
- Manual speaker naming

**Phase 5 — Meeting Trackers**
- Decisions
- Commitments
- Tasks
- Unresolved discussions

**Phase 6 — Search and Ask AI**
- Meeting search
- Vector retrieval
- Evidence-based answers

### Post-MVP

**Phase 7:** Live recording and real-time transcription.

**Phase 8:** Meeting outputs and document generation.

**Phase 9:** Meeting Memory Graph and Decision Conflict Detector.

**Phase 10:** Project generation and deadline-risk intelligence.

**Phase 11:** Analytics and meeting insights.

**Phase 12:** Security hardening, deployment, privacy controls, and full organization management.

## 12. Integration Strategy

Prioritize:

1. Zoom
2. Google Meet
3. Microsoft Teams
4. Webex and other supported platforms later

Use official APIs, OAuth, and authorized permissions.

Maintain separate integration adapters because platform capabilities and approval requirements differ.

## 13. Engineering Principles

- Build a modular monolith first.
- Keep integrations provider-independent.
- Use database migrations for schema changes.
- Write tests for important functionality.
- Keep secrets outside Git.
- Commit and push completed milestones.
- Prefer maintainable and documented code.
- Do not claim AI certainty without supporting evidence.
- Build for real-world reliability and privacy.

## 14. Current Project Status

Completed:

- Ubuntu and WSL development environment
- Docker setup
- PostgreSQL with pgvector
- Redis
- FastAPI backend foundation
- Health-check endpoint
- Initial automated test
- Alembic migration
- GitHub repository
- First GitHub commit and push

Current milestone: Phase 0 documentation.

---

**MeetMind AI — Your meetings. Your memory. Your next move.**
