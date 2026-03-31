# Futurismo OS - Project TODO

## Phase 1: Backend Schema & Data Structure
- [x] Define database schema for users, scores, levels, quiz questions, educational content, certificates
- [x] Create Drizzle schema with all necessary tables
- [x] Generate and apply database migrations
- [x] Create database query helpers in server/db.ts

## Phase 2: Frontend Base & Design System
- [x] Setup cyberpunk neon/cyan design theme with CSS variables
- [x] Create global styling with neon effects and HUD aesthetic
- [x] Implement responsive mobile-first layout structure
- [x] Create main App.tsx navigation and routing
- [x] Design and implement HUD component (score, level, energy display)
- [x] Create reusable UI components for neon/cyberpunk theme

## Phase 3: Educational Module
- [x] Create educational content structure for futurismo italiano (history, artists, works)
- [x] Implement interactive cards for Marinetti, Boccioni, Balla
- [x] Add artwork showcase with descriptions
- [x] Create educational page with navigation between topics
- [x] Add animations and transitions for immersive experience

## Phase 4: Gamification System
- [x] Implement user points/score system
- [x] Create level progression system (1-10 levels)
- [x] Implement energy/stamina system
- [x] Create quiz component with question display and answer validation
- [x] Add feedback system (correct/incorrect responses)
- [x] Integrate quiz with points and energy mechanics
- [x] Create game area with interactive elements

## Phase 5: Ranking & Real-time Data
- [x] Create ranking page displaying top 10 players
- [x] Implement real-time ranking updates (polling or WebSocket)
- [x] Add user's current position in ranking
- [x] Create tRPC procedures for ranking queries
- [x] Implement score persistence to database
- [x] Add user progress tracking

## Phase 6: Chatbot Integration
- [x] Create chatbot UI component with message history
- [x] Integrate LLM (invokeLLM) for responses about futurismo
- [x] Implement system prompt for futurismo-specific knowledge
- [x] Add quiz hint functionality through chatbot
- [x] Create conversational interface with streaming support

## Phase 7: Certificate Generation
- [x] Create certificate template design
- [x] Implement certificate generation with user data
- [x] Add unique image generation for each certificate
- [x] Create certificate download/sharing functionality
- [x] Trigger certificate generation when user completes all modules

## Phase 8: Owner Notifications
- [x] Implement notification system for owner milestones
- [x] Add notification trigger for top 10 ranking achievement
- [x] Add notification trigger for max level reached
- [x] Add notification trigger for record score achieved
- [x] Create notification UI or integration with owner dashboard

## Phase 9: Testing, Polish & Delivery
- [x] Write vitest tests for critical features
- [x] Test mobile responsiveness across devices
- [x] Optimize performance for mobile devices
- [x] Test quiz and gamification mechanics
- [x] Test ranking updates and real-time features
- [x] Polish animations and transitions
- [x] Final QA and bug fixes
- [x] Create checkpoint and prepare for delivery


## Bugs & Fixes
- [x] Fix OAuth callback error on login - added missing columns (completedModules, certificateGenerated, certificateUrl) to users table
- [x] Fix Quiz page - connected to database and display seeded questions
- [x] Fix Game page - implemented interactive "Dodge the Critics" minigame with scoring
- [x] Fix Education layout - fixed card overlapping button issue on Obras tab with proper flexbox layout
- [x] Add navigation tabs/menu in Education page - tabs now sticky and properly organized
- [x] Seed database with quiz questions and educational content - executed successfully
- [x] DEBUG: Quiz page error - fixed nested anchor tags in Home.tsx
- [x] DEBUG: Game circle not moving - refactored game loop with proper refs and state management
- [x] DEBUG: Game collision detection - fixed collision detection at player position (bottom)
- [x] DEBUG: Game score not updating - implemented proper scoring (10 pts per dodged obstacle)
- [x] FEATURE: Remove Level from HUD display - removed Level section, kept Score and Energy
- [x] FEATURE: Remove Certificate from HUD display - Certificate removed from HUD
- [x] FEATURE: Remove progress display from /profile page - removed Progresso card
- [x] FEATURE: Change button colors - blue default with red hover - added .btn-blue class
- [x] FEATURE: Adapt game for mobile - responsive layout and touch controls
- [x] FEATURE: Add Instagram-style bottom tab menu for navigation - BottomNav component
- [x] FEATURE: Add footer with student credits (Wallace Castello Dutra 3M02ADM) - Footer component
- [x] FEATURE: Add images of futurist artworks to Education/Obras section - 3 artworks uploaded to CDN
- [x] BUG: Decrease HUD Score and Energy box sizes - reduced padding, text sizes, and gap
- [x] BUG: Fix Quiz error - question.options.map is not a function - added JSON parsing for options
- [x] BUG: Make buttons black and visible (logout and all others) - Navigation/Home/Chatbot/Education buttons updated
- [x] BUG: Re-add Instagram-style tab menu - BottomNav already in App.tsx
- [x] BUG: Reposition or drastically reduce HUD Score/Energy boxes - moved to right sidebar, compact design
- [x] BUG: Standardize Quiz and Game buttons to black (btn-blue class updated)
- [x] QA: Verify no low-contrast buttons remain across all pages
- [x] QA: Test BottomNav + HUD layout on mobile to prevent overlap
- [x] UI: Reposition Score/Energy HUD to better location (not floating) - moved to horizontal bar below Navigation
- [x] UI: Add animated background effect to main pages - added grid + gradient animations
- [x] FEATURE: Add nickname edit option in Profile page - implemented with edit/save/cancel buttons
- [x] FEATURE: Add profile picture upload in Profile page - added file upload with preview
- [x] BUG: Improve BottomNav menu - make Profile accessible - increased height to 80px, all 6 tabs visible


## New Requests
- [x] BUG: Fix image upload in profile - file input now clickable and functional
- [x] FEATURE: Replace Manus OAuth with simple email + nickname login - implemented simpleLogin mutation
- [x] FEATURE: Save user email and nickname to database - users table updated with email unique constraint
- [x] FEATURE: Implement login form on home page or separate login page - created /login page


## Login Implementation Fix
- [x] Implement proper session/JWT authentication for simple login - JWT session created in simpleLogin mutation
- [x] Make auth.me work with simple login (not OAuth) - authenticateRequest updated to handle simple login
- [x] Ensure protectedProcedure works with simple login - protectedProcedure uses ctx.user from session
- [x] Test login -> authenticated requests -> logout flow - Login.tsx updated with proper cache invalidation
