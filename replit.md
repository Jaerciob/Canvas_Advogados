# MarketingPro - Digital Marketing Strategy Platform

## Project Overview
A comprehensive digital marketing strategy development platform that leverages AI to transform social media campaign planning into an intuitive, data-driven experience.

## Core Technologies
- React frontend with TypeScript
- Express.js backend
- Authentication using Passport.js
- Multi-platform support (Facebook, LinkedIn, YouTube, TikTok, Instagram)
- AI-powered competitive analysis and strategy generation
- Platform-specific content strategy tools
- Responsive design with Tailwind CSS
- Google Gemini API integration for strategic recommendations and content generation

## Recent Changes
✓ Replaced OpenAI API with Google Gemini API (26/07/2025)
✓ Created new Gemini service with content generation capabilities
✓ Updated all AI-powered features to use Google Gemini
✓ Fixed authentication synchronization between backend and frontend (26/07/2025)
✓ Corrected navigation menu display for authenticated users
✓ Fixed preview functionality to work with Gemini base64 image responses
✓ Improved registration system with better error handling for existing users
✓ Implemented 3-step campaign creator workflow
✓ Added comprehensive form step with campaign details
✓ Form includes: name, type, channel, audience, objective, budget, dates, key messages
✓ Workflow: 1. Formulário → 2. Gerar Conteúdo → 3. Preview
✓ Form validation ensures required fields completed before proceeding
✓ Fixed critical authentication issue - replaced apiRequest with direct fetch calls (26/07/2025)
✓ Corrected session cookie handling with credentials: "include" 
✓ Resolved header menu not updating after login - now shows authenticated user correctly
✓ Enhanced prompt field validation in campaign creator with visual feedback
✓ Fixed header component to prevent showing login buttons during authentication loading state
✓ Added loading spinner for smooth authentication state transitions
✓ Improved condition checking with isAuthenticated && user for authenticated menu display

## User Preferences
- Language: Portuguese (Brazilian)
- Communication: Clear, non-technical explanations
- Focus: Practical solutions that work immediately

## Project Architecture
### Frontend Structure
- React with TypeScript
- Wouter for client-side routing
- TanStack Query for data fetching
- Shadcn/UI components with Tailwind CSS

### Backend Structure
- Express.js server
- PostgreSQL database with Drizzle ORM
- Session-based authentication
- RESTful API design

## Key Features
1. **Campaign Creator** - Multi-tab interface for creating social media campaigns
   - Setup: Choose campaign type and creative format
   - Generate: Create content with AI assistance
   - Preview: View final post before publishing

2. **AI Integration** - OpenAI-powered content generation
3. **Multi-platform Support** - Instagram, Facebook, LinkedIn, X, TikTok
4. **User Management** - Authentication and session handling
5. **Campaign Management** - Save and organize created campaigns

## Current Status
The application is functional with the preview feature now working correctly. Users can navigate between tabs and see appropriate feedback when trying to preview without an image.