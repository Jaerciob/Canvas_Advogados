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
- OpenAI API integration for strategic recommendations

## Recent Changes
✓ Removed configuration screen from campaign creator (25/07/2025)
✓ Campaign creator now starts directly at "Generate Content" step
✓ Simplified workflow from 3 tabs to 2 tabs (Generate Content + Preview)
✓ Fixed preview functionality with proper error handling
✓ Added tab navigation system with visual indicators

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