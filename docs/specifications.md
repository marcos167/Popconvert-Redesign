# Popconvert Redesign - Technical Specifications

## Component Specifications

### On-site Elements

#### Sticky Bars (Top & Bottom)

**Visual Specifications:**
- Height: 60px (mobile), 70px (desktop)
- Background: Glassmorphism effect with `backdrop-filter: blur(20px)`
- Border: 1px solid with 15% white opacity
- Shadow: Large shadow with subtle glow
- Border radius: None (full width)

**Interaction States:**
- **Hidden:** `translateY(-100%)` for top, `translateY(100%)` for bottom
- **Visible:** `translateY(0)` with 500ms bounce easing
- **Hover (CTA):** Button lifts 2px with enhanced shadow

**Animations:**
- Entry: Slide-in with 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)
- Exit: Slide-out with 350ms ease-out
- Auto-hide on scroll: Smooth transition based on scroll direction

**Responsive Behavior:**
- Mobile: Stack content vertically, full-width CTA
- Desktop: Horizontal layout with flex-end CTA

---

#### FOMO Bar

**Visual Specifications:**
- Height: 70px (mobile), 80px (desktop)
- Background: Linear gradient (warning → accent)
- Countdown circle: 60px diameter with SVG progress ring
- Numeric display: 40px min-width per unit, monospace font

**Interaction States:**
- **Active:** Countdown running, progress bar animating
- **Expired:** Gray state with "Expired" message
- **Pulsing:** Coupon code pulses every 2s

**Animations:**
- Countdown: Updates every 1000ms
- Progress bar: Linear decrease over total time
- Circle progress: Stroke-dashoffset animation
- Entry: Slide-down from top with 500ms delay

**Countdown Logic:**
- Default duration: 15 minutes
- Updates: Hours, minutes, seconds
- Circle: Circumference = 2πr, offset based on percentage

---

#### Reminder Bar

**Visual Specifications:**
- Max width: 400px
- Position: Fixed bottom-right with 24px margins
- Background: Glassmorphism with blur
- Border radius: 16px
- Icon: 40px circle with gradient background

**Interaction States:**
- **Hidden:** `translateY(150%)` off-screen
- **Visible:** `translateY(0)` with bounce animation
- **Icon:** Pulses every 2s

**Animations:**
- Entry: Slide-up with 500ms bounce easing after 5s delay
- Exit: Slide-down with 350ms ease-out
- Auto-dismiss: After 10s (optional)

---

#### Invitation Widget

**Visual Specifications:**
- **Collapsed:** 60px circle
- **Expanded:** 300px min-width card
- Position: Fixed bottom-right (32px margins)
- Badge: 24px circle, top-right offset

**Interaction States:**
- **Collapsed:** Circle with icon and badge
- **Expanded:** Full card with content
- **Hover (collapsed):** Scale 1.1 with enhanced glow

**Animations:**
- Pulse: Continuous 3s pulse on circle
- Badge bounce: 2s infinite bounce
- Expansion: Scale-in 250ms ease-out
- Auto-expand: After 8s (optional)

---

### Gamified Pop-ups

#### Spin the Wheel

**Visual Specifications:**
- Wheel diameter: 350px (desktop), 280px (mobile)
- Segments: 6 equal sections (60° each)
- Center circle: 80px diameter
- Pointer: 40px triangle at top
- Border: 8px solid elevated background

**Game Mechanics:**
- Rotation: 5-8 full spins + random angle
- Duration: 4000ms
- Easing: cubic-bezier(0.17, 0.67, 0.12, 0.99)
- Physics: Deceleration curve for realistic spin

**Animations:**
- Spin: Rotate from 0° to final angle
- Pointer: Static (wheel rotates beneath)
- Result: Fade-in prize display after spin completes

---

#### Slot Machine

**Visual Specifications:**
- Reels: 3 columns, 100px wide × 120px tall each
- Symbols: 7 emoji options (🍒🍋🍊🍇💎⭐7️⃣)
- Background: Elevated dark with inset shadow
- Lever: 60px × 120px gradient button

**Game Mechanics:**
- Spin duration: 2000ms base + 500ms per reel
- Stagger: Each reel stops 500ms after previous
- Symbol selection: Random from array
- Lever animation: Pull down 20px on click

**Animations:**
- Reel spin: Continuous vertical scroll (100ms linear)
- Lever pull: TranslateY(20px) for 200ms
- Stop: Snap to symbol position

---

#### Pick a Gift

**Visual Specifications:**
- Grid: 3×3 (desktop), 2×3 (mobile)
- Item size: Square aspect ratio
- Icons: 80px emoji
- Border: 2px solid, increases on hover

**Interaction States:**
- **Normal:** Default border, no transform
- **Hover:** Border color changes, lift 5px, shake animation
- **Selected:** Success border, success background
- **Revealed:** Bounce animation

**Animations:**
- Hover: Shake 500ms, scale 1.1
- Selection: Scale-in 500ms
- Reveal: Bounce 600ms

---

#### TNT

**Visual Specifications:**
- Items: 3 blocks, 120px × 140px each
- Background: Accent gradient
- Fuse: 4px × 30px stick with spark emoji
- Spacing: 32px gap between items

**Game Mechanics:**
- Click triggers explosion
- One-time interaction per item
- Random prize assignment

**Animations:**
- Hover: Scale 1.05
- Explosion: Scale 1.5 → 0 over 600ms with opacity fade
- Fuse spark: Pulse 1s infinite

---

#### Scratch Card

**Visual Specifications:**
- Canvas: 400px × 300px
- Scratch radius: 20px
- Overlay: Purple gradient with texture dots
- Progress bar: Below canvas

**Game Mechanics:**
- Touch/mouse drag to scratch
- Tracks scratched percentage
- Auto-reveal at 70% threshold
- Canvas composite operation: destination-out

**Animations:**
- Scratch: Immediate reveal
- Progress: Real-time percentage update
- Auto-reveal: Fade-out canvas over 500ms

---

#### Treasure Hunt

**Visual Specifications:**
- Grid: 3×3 (desktop), 2×3 (mobile)
- Chests: Square aspect ratio, gradient background
- Icons: 80px emoji (🎁 → 💎 or 📦)
- Border: 3px solid

**Game Mechanics:**
- Random winning chest selection on init
- One chest contains prize
- Others show empty state
- One-time selection

**Animations:**
- Hover: Lift 5px, scale 1.05
- Open (win): Bounce 600ms, icon change to 💎
- Open (empty): Icon change to 📦, grayscale filter

---

#### Countdown Pop-up

**Visual Specifications:**
- Timer units: 100px wide × auto height
- Font size: 80px (desktop), 48px (mobile)
- Circle: 200px diameter with SVG ring
- Gradient text: Primary gradient clip

**Countdown Logic:**
- Default: 10 minutes
- Updates: Every 1000ms
- Display: HH:MM:SS format
- Circle: Circumference-based progress

**Animations:**
- Number change: Smooth transition
- Circle: Stroke-dashoffset linear
- Expiry: Replace with "Time's up!" message

---

#### Corner Pop-up

**Visual Specifications:**
- Max width: 380px
- Position: Fixed bottom-right (32px margins)
- Image: 200px height, cover fit
- Border radius: 24px

**Interaction States:**
- **Hidden:** `translateX(150%)` off-screen
- **Visible:** `translateX(0)` with bounce
- **Close hover:** Rotate 90°

**Animations:**
- Entry: Slide-in from right after 2s delay
- Exit: Slide-out to right
- Close button: Rotate on hover

---

#### Regular Pop-up

**Visual Specifications:**
- Max width: 800px
- Layout: 50/50 grid (image | form)
- Image: Full height, cover fit
- Form padding: 48px

**Responsive Behavior:**
- Desktop: Side-by-side layout
- Mobile: Stacked (image top, form bottom)
- Image height (mobile): 200px

---

#### Info Pop-up

**Visual Specifications:**
- Max width: 700px
- Image: Contain fit (vertical), cover fit (horizontal)
- Max height: 600px (vertical), 400px (horizontal)
- Background: Tertiary for letterboxing

---

### 3-Step Flow System

#### Step 1: Opt-in

**Visual Specifications:**
- Max width: 450px centered
- Icon: 80px gradient square with rounded corners
- Form spacing: 24px between fields
- Benefits list: Tertiary background card

**Elements:**
- Header with icon
- Title + subtitle
- Email/name/phone inputs
- Consent checkbox
- Privacy policy link
- Submit button (full width)

**Animations:**
- Icon: Pulse 2s infinite
- Entry: Slide-in from right
- Submit: Loading state on button

---

#### Step 2: Game

**Visual Specifications:**
- Min height: 400px
- Game centered in area
- Instruction text above game
- Loading spinner if needed

**Flow:**
- Transition from step 1
- Initialize game mechanics
- Wait for game completion
- Auto-advance to step 3 on win

**Animations:**
- Entry: Slide-in from right
- Exit: Slide-out to left

---

#### Step 3: Reward

**Visual Specifications:**
- Celebration icon: 100px emoji
- Title: 64px gradient text
- Coupon container: 500px max-width
- Coupon code: 48px monospace
- Border: 2px dashed primary

**Elements:**
- Celebration animation
- Prize display
- Coupon code with copy button
- Reward details (expiry, min purchase)
- Action buttons (apply, visit site)
- Social sharing buttons

**Animations:**
- Entry: Slide-in with confetti
- Confetti: 50 particles, 3s duration
- Icon: Bounce on entry
- Copy button: Success feedback

---

## Animation Specifications

### Keyframes Library

```css
fadeIn: opacity 0 → 1
fadeOut: opacity 1 → 0
slideInUp: translateY(20px) + opacity 0 → translateY(0) + opacity 1
slideInDown: translateY(-20px) + opacity 0 → translateY(0) + opacity 1
slideInLeft: translateX(-20px) + opacity 0 → translateX(0) + opacity 1
slideInRight: translateX(20px) + opacity 0 → translateX(0) + opacity 1
scaleIn: scale(0.9) + opacity 0 → scale(1) + opacity 1
pulse: scale(1) → scale(1.05) → scale(1), opacity 1 → 0.8 → 1
shake: translateX oscillation ±5px
spin: rotate 0deg → 360deg
bounce: translateY 0 → -25% → 0 with easing
glow: brightness 1 → 1.3 → 1
```

### Timing Functions

- **Fast:** 150ms cubic-bezier(0.4, 0, 0.2, 1)
- **Base:** 250ms cubic-bezier(0.4, 0, 0.2, 1)
- **Slow:** 350ms cubic-bezier(0.4, 0, 0.2, 1)
- **Bounce:** 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)

---

## Responsive Specifications

### Breakpoints

- **Mobile:** 0-639px
- **Tablet:** 640-1023px
- **Desktop:** 1024px+

### Adjustments by Breakpoint

**Mobile (<640px):**
- Font sizes: Reduce by 0.25-0.5rem
- Padding: Reduce to SM/MD scale
- Grids: 1-2 columns max
- Pop-ups: 95vw width
- Sticky bars: Stack vertically

**Tablet (640-1023px):**
- Font sizes: Moderate scaling
- Grids: 2-3 columns
- Pop-ups: 80vw width

**Desktop (1024px+):**
- Full font sizes
- Grids: 3-4 columns
- Pop-ups: Fixed max-width
- Hover states: Fully enabled

---

## Performance Specifications

### Optimization Techniques

1. **CSS:**
   - Use `transform` and `opacity` for animations (GPU accelerated)
   - Avoid animating `width`, `height`, `top`, `left`
   - Use `will-change` sparingly for complex animations

2. **JavaScript:**
   - Event delegation for click handlers
   - RequestAnimationFrame for smooth animations
   - Debounce scroll/resize handlers

3. **Images:**
   - Lazy load below-fold images
   - Use appropriate formats (WebP with fallbacks)
   - Optimize file sizes

4. **Canvas:**
   - Limit scratch card canvas size
   - Clear canvas when not in use
   - Use requestAnimationFrame for smooth drawing

---

## Accessibility Specifications

### Keyboard Navigation

- All interactive elements: Tab-accessible
- Modals: Focus trap when open
- Escape key: Close active modal
- Enter/Space: Activate buttons

### ARIA Labels

- Buttons: Descriptive labels
- Progress indicators: `role="progressbar"` with `aria-valuenow`
- Modals: `role="dialog"` with `aria-modal="true"`
- Close buttons: `aria-label="Close"`

### Screen Reader Support

- Semantic HTML structure
- Alt text for images
- Live regions for dynamic content
- Skip links where appropriate

---

## Browser Compatibility

### Required Features

- CSS Custom Properties
- CSS Grid & Flexbox
- CSS Transforms & Transitions
- Canvas API
- Clipboard API
- ES6+ JavaScript

### Fallbacks

- `-webkit-` prefixes for Safari
- Backdrop-filter fallback background
- Clipboard API fallback for older browsers

---

This specification document provides all technical details needed for implementation and quality assurance testing.
