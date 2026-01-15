# Project Creation Prompt: Interactive Code Learning Platform

## Project Overview
Create an interactive, gamified web development learning platform called "CodeQuest" (or similar name) that teaches HTML, CSS, and JavaScript through hands-on coding challenges. The platform should provide real-time code execution, automated validation, progress tracking, and an engaging user experience.

## Technology Stack Requirements

**Frontend Framework:**
- React 18+ using functional components and hooks
- Vite as the build tool and development server
- React DOM for rendering

**Styling:**
- Tailwind CSS 3+ for utility-first styling
- PostCSS with Autoprefixer
- Support for both light and dark themes

**Additional Libraries:**
- canvas-confetti for celebration animations
- LocalStorage API for progress persistence

## Core Features & Functionality

### 1. Challenge System
- **Progressive Challenge Structure**: Create 15+ coding challenges organized into 5 difficulty levels:
  - Level 1: HTML Basics (headings, paragraphs, lists, images, links, forms)
  - Level 2: CSS Styling (text styling, box model, borders, hover effects)
  - Level 3: CSS Layout (flexbox, navigation bars, responsive design)
  - Level 4: JavaScript Basics (alerts, DOM manipulation, event listeners, variables)
  - Level 5: JavaScript Interactivity (random generation, toggles, dynamic styling)

- **Challenge Locking System**: 
  - First challenge is always unlocked
  - Subsequent challenges unlock only after completing the previous one
  - Visual indicators: 🔒 (locked), 🔓 (unlocked), ✅ (completed)

- **Challenge Data Structure**: Each challenge should include:
  ```javascript
  {
    id: number,                    // Unique identifier
    level: number,                 // Difficulty level (1-5)
    title: string,                 // Challenge name
    description: string,           // Brief overview
    objectives: array,             // Learning goals
    instructions: array,           // Step-by-step tasks
    starterCode: {
      html: string,                // Initial HTML code
      css: string,                 // Initial CSS code
      js: string                   // Initial JavaScript code
    },
    primaryLanguage: string,       // 'html', 'css', or 'js'
    hints: array,                 // Progressive hints array
    validation: object            // Validation criteria (see below)
  }
  ```

### 2. Multi-Tab Code Editor
- **Three-Tab Interface**: Separate tabs for HTML, CSS, and JavaScript
- **Tab Icons**: Visual icons for each language (🌐 HTML, 🎨 CSS, ⚡ JavaScript)
- **Auto-Focus**: Automatically switch to the primary language tab when a challenge loads
- **Code Input**: Large textarea with:
  - Monospace font for code readability
  - Dark/light theme support
  - No spell-check or auto-correct
  - Proper focus states and visual feedback

### 3. Live Preview System
- **Real-Time Rendering**: Display code output instantly as user types
- **Iframe Implementation**: Use iframe with `srcdoc` attribute for security isolation
- **Sandbox Security**: Apply `sandbox="allow-scripts"` to prevent XSS attacks
- **Error Handling**: Display JavaScript errors visually in the preview window
- **Complete HTML Document**: Inject HTML, CSS, and JS into a full HTML document structure

### 4. Automated Validation System
Implement three types of validation:

**DOM Validation:**
- Check for element existence using selectors
- Verify minimum element counts
- Validate text content matches
- Check for required attributes

**CSS Validation:**
- Verify CSS selectors exist
- Check for property existence
- Validate property values (with regex matching)
- Support for class and ID selectors

**JavaScript Validation:**
- Check for keyword/function presence
- Pattern matching in code
- Case-insensitive matching

Validation should return boolean results and provide instant feedback.

### 5. Progress Tracking
- **Visual Progress Bar**: Animated progress bar showing completion percentage
- **Star System**: Display up to 5 stars (⭐) based on completed challenges
- **Progress Counter**: Show "completed/total" challenges
- **LocalStorage Persistence**: Save progress automatically:
  - Completed challenge IDs
  - Current challenge ID
  - Persist across browser sessions

### 6. User Interface Components

**Header:**
- Gradient background (purple to blue)
- Platform logo and title
- Progress bar and star display
- Dark/light mode toggle button

**Sidebar (Challenge List):**
- Group challenges by level
- Show challenge status icons
- Clickable navigation (only unlocked challenges)
- Highlight current active challenge
- Responsive to theme changes

**Main Work Area:**
- Challenge info panel showing:
  - Challenge title and description
  - Numbered instruction list
  - Hint and Reset buttons
- Split view: Code Editor (left) and Live Preview (right)
- Action buttons at bottom:
  - "Check Solution" button (prominent, green)

**Floating Help Chat:**
- Floating button in bottom-right corner
- Slide-in chat window
- Quick help topics:
  - Challenge Hint
  - HTML Help
  - CSS Help
  - JavaScript Help
- Message history display
- Context-aware hints based on current challenge

### 7. Celebration & Feedback
- **Confetti Animation**: Trigger canvas-confetti on successful challenge completion
- **Success Message**: Display congratulatory message overlay
- **Auto-Advance**: Automatically move to next challenge after 2 seconds
- **Error Feedback**: Show alert/notification when validation fails

### 8. Dark Mode Support
- **Theme Toggle**: Button in header to switch themes
- **Complete Theme Support**: All components must support both themes
- **Consistent Colors**:
  - Light: Gray-50 background, white cards, gray-900 text
  - Dark: Gray-900 background, gray-800 cards, white text
- **Smooth Transitions**: Theme changes should be animated

## Component Architecture

Create the following React components:

1. **App.jsx** - Main application component
   - State management (challenge ID, completed challenges, code, active tab, theme)
   - Challenge navigation logic
   - Progress saving/loading
   - Code validation coordination

2. **ChallengeList.jsx** - Sidebar navigation
   - Group challenges by level
   - Display status indicators
   - Handle challenge selection

3. **CodeEditor.jsx** - Multi-tab code editor
   - Tab switching interface
   - Code input handling
   - Theme-aware styling

4. **LivePreview.jsx** - Real-time preview
   - Iframe management
   - Code injection via srcdoc
   - Error handling

5. **ProgressBar.jsx** - Progress display
   - Animated progress bar
   - Star display
   - Percentage calculation

6. **HelpChat.jsx** - Help assistant
   - Floating chat interface
   - Quick help topics
   - Message history

7. **CelebrationEffect.jsx** - Success animation
   - Canvas confetti integration
   - Success message overlay

## Utility Functions

**storage.js:**
- `saveProgress(data)` - Save to localStorage
- `loadProgress()` - Load from localStorage

**validation.js:**
- `validateChallenge(challenge, code)` - Main validation function
- `validateDOM(code, checks)` - DOM validation logic
- `validateCSS(code, checks)` - CSS validation logic
- `validateJS(code, checks)` - JavaScript validation logic

## UI/UX Requirements

### Layout Structure
```
┌─────────────────────────────────────────────┐
│  Header (Gradient)                           │
│  Logo | Title | Progress | Theme Toggle     │
├──────┬──────────────────────────────────────┤
│      │  Challenge Info Panel                 │
│ Side │  ┌──────────┬──────────────┐        │
│ bar  │  │  Editor  │  Preview     │        │
│      │  │  HTML    │  Live Output │        │
│ List │  │  CSS     │              │        │
│      │  │  JS      │              │        │
│ of   │  └──────────┴──────────────┘        │
│ Chall│  [Hint] [Reset]  [Check Solution]   │
│ enges│                                      │
└──────┴──────────────────────────────────────┤
│  💬 Floating Chat (Bottom Right)            │
└─────────────────────────────────────────────┘
```

### Design Principles
- **Minimalist**: Clean, distraction-free interface
- **Responsive**: Adapt to different screen sizes
- **Visual Hierarchy**: Important elements stand out
- **Feedback-Rich**: Immediate visual responses to actions
- **Accessible**: Proper contrast, readable fonts

### Color Scheme
- **Primary Gradient**: Purple-600 to Blue-600
- **Success**: Green-500
- **Warning**: Yellow-500
- **Error**: Red-500
- **Neutral**: Gray scale for backgrounds and text

## Technical Requirements

### Build Configuration
- Vite config with React plugin
- Tailwind CSS configuration
- PostCSS configuration with Autoprefixer
- Development server on port 5173 (or configurable)

### Code Quality
- Use functional components with hooks
- Proper prop passing and state management
- Error handling in critical paths
- Clean, readable code with comments
- ES6+ syntax (arrow functions, destructuring, template literals)

### Security
- Iframe sandbox for code execution
- No direct DOM manipulation of user code
- Input validation before execution
- Error boundaries for JavaScript errors

### Performance
- Efficient re-renders using React hooks
- LocalStorage for persistence (lightweight)
- Optimized bundle size
- Fast HMR during development

## Sample Challenge Examples

Include at least these challenge types:

1. **HTML Challenge**: "Create a Heading and Paragraph"
   - Starter: Empty HTML comment
   - Validation: Check for h1 and p elements with specific text

2. **CSS Challenge**: "Style Text"
   - Starter: HTML with h1 and p, empty CSS
   - Validation: Check for color and font-size properties

3. **JavaScript Challenge**: "Change Text on Click"
   - Starter: HTML with button and paragraph, partial JS
   - Validation: Check for addEventListener and textContent usage

## Additional Features (Optional Enhancements)

- Syntax highlighting in code editor
- Code autocomplete
- Multiple hint levels
- Challenge difficulty ratings
- Time tracking per challenge
- Code sharing functionality
- User accounts and cloud sync
- Leaderboards
- Achievement badges

## Deliverables

1. Complete React application with all components
2. Challenge data file with 15+ challenges
3. Validation system for all three languages
4. Responsive, modern UI with dark mode
5. Progress tracking with localStorage
6. Working live preview system
7. Celebration animations
8. Help system
9. Package.json with all dependencies
10. README with setup instructions

## Success Criteria

The platform should:
- ✅ Load and display challenges correctly
- ✅ Allow code editing in all three languages
- ✅ Show live preview updates in real-time
- ✅ Validate solutions accurately
- ✅ Track and persist progress
- ✅ Provide helpful feedback and hints
- ✅ Celebrate successful completions
- ✅ Support dark/light themes
- ✅ Work responsively on different screen sizes
- ✅ Provide smooth, engaging user experience

---

**Note**: This prompt is designed to create a production-ready, educational web application that teaches web development fundamentals through interactive coding challenges. The focus should be on creating an intuitive, gamified learning experience that motivates users to complete challenges and learn progressively.

