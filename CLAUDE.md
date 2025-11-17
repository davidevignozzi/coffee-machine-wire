# Coffee Machine Interface - Design Guidelines

## General Rules

### Device Specifications
- **Screen dimensions**: 360px × 720px (fixed)
- **Device style**: White background with rounded corners (12px border-radius)
- **Shadow**: `0 20px 60px rgba(0, 0, 0, 0.5)`
- **Status bar height**: 28px
- **Status bar background**: `#2c2c2c`
- **Title bar**: White background with 2px solid black bottom border

### Navigation Between Concepts
All concepts share the same external navigation controls:

- **Position**: Fixed at top center of viewport (`position: fixed; top: 20px; left: 50%; transform: translateX(-50%)`)
- **Z-index**: 9999 (always on top)
- **Layout**: Horizontal row with three components:
  1. Concept switcher buttons (Concept 1, 2, 3)
  2. Notes button (📝 Notes)
  3. Test credit button (+0.50€ green circular button)

**Navigation CSS file**: `controls.css` (shared across all concepts)

### Color Palette

The interface uses a **neutral color scheme** with semantic colors for specific states:

#### Base Colors
- **Primary**: Black (`#000`) and dark gray (`#2c2c2c`)
- **Backgrounds**: White (`#fff`), light gray (`#f5f5f5`, `#e0e0e0`)
- **Text**: Black (`#000`, `#1a1a1a`), gray (`#666`, `#999`)
- **Borders**: Light gray (`#e0e0e0`)

#### Semantic Colors
- **Warning/Insufficient credit**: Orange (`#ff9500`)
  - Used for insufficient credit indicators
  - Used for change/resto messages
  - Background tint: `#fff3e0`

- **Error/Stop**: Red (`#ff0000`)
  - Used for stop button
  - Used for critical warnings
  - Hover state: `#cc0000`

- **Success**: Green (`#4caf50`) - Only for test credit button
  - Hover state: `#45a049`

#### Interactive States
- **Active/Selected**: Dark gray background (`#2c2c2c`) with white text
- **Hover**: Slightly darker shade (`#1a1a1a` for dark elements, `#f5f5f5` for light elements)
- **Disabled**: Light gray (`#ccc`)

### Typography
- **Font family**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif`
- **Title size**: 24px, weight 400
- **Button text**: 14-16px, weight 500-700
- **Labels**: 12-14px, weight 600

### Animations
- **Transitions**: `all 0.2s` or `all 0.3s ease`
- **Stop button**:
  - **Idle state**: Pulse animation (1.5s infinite)
    - Scales from 1 to 1.05
    - Opacity from 1 to 0.7
  - **When clicked**: Blinking animation
    - Duration: 0.3s per blink
    - Repeats: 3 times (total 0.9s delay)
    - Opacity: 1 → 0.3 → 1
    - After animation completes, dispensing stops

### File Structure
- **HTML**: `index3.html` (or respective concept number)
- **CSS**: `style3.css` (concept-specific) + `controls.css` (shared navigation)
- **JavaScript**: `script3.js` (concept-specific logic)

### Shared Controls (controls.css)
Must include:
- Concept navigation buttons (horizontal layout)
- Notes button
- Test credit button (+0.50€)
- Same styling across all concepts

### Product Data Structure
```javascript
const productsByCategory = {
  coffee: [
    { name: "Espresso", price: 1.0, icon: "☕" },
    { name: "Macchiato", price: 1.0, icon: "☕" },
    { name: "Americano", price: 1.0, icon: "☕" },
    { name: "Ristretto", price: 1.5, icon: "☕" },
    { name: "Lungo", price: 1.2, icon: "☕" },
    { name: "Doppio", price: 1.8, icon: "☕" },
  ],
  latte: [
    { name: "Cappuccino", price: 1.5, icon: "🥛" },
    { name: "Latte Macchiato", price: 1.6, icon: "🥛" },
    { name: "Flat White", price: 1.7, icon: "🥛" },
    { name: "Caffè Latte", price: 1.5, icon: "🥛" },
  ],
  choco: [
    { name: "Hot Chocolate", price: 1.8, icon: "🍫" },
    { name: "Mocha", price: 2.0, icon: "🍫" },
    { name: "White Chocolate", price: 1.9, icon: "🍫" },
  ],
  tea: [
    { name: "Green Tea", price: 1.0, icon: "🍵" },
    { name: "Black Tea", price: 1.0, icon: "🍵" },
    { name: "Chamomile", price: 1.2, icon: "🍵" },
    { name: "Earl Grey", price: 1.2, icon: "🍵" },
  ],
  acqua: [
    { name: "Still Water", price: 0.5, icon: "💧" },
    { name: "Sparkling Water", price: 0.6, icon: "💧" },
  ],
};
```

### Customization Options
Each product can be customized with:
- **Size**: Small, Medium, Large, XLarge
- **Sugar levels**: 0, 1, 2, 3 (visual representation: `[]`, `[][]`, `[][][]`, `[][][][]`)

### Credit System
- Test button adds 0.50€ per click
- Display format: `€X.XX` (two decimal places)
- Insufficient credit state: Show orange color on credit value
- Dispensing deducts product price from credit
- Return change if credit > product price

### Dispensing Flow
1. User selects product and customizes
2. Clicks "Start dispensing" button (disabled if insufficient credit)
3. Dispensing view shows animated cup filling
4. Stop button available during dispensing (red, pulsing)
5. **When Stop is clicked**:
   - Button blinks 3 times (0.9s total delay)
   - After blinking completes, dispensing stops
   - Shows completion view
6. Completion view shows:
   - **Title bar is hidden** (no "Select a product" text visible)
   - Success message
   - Change amount (if any) in orange
   - "Back to Home" button
   - **Auto-return to home after 5 seconds**

### Stop Button CSS Implementation
```css
.stop-button {
  animation: pulse 1.5s infinite;
}

.stop-button.blinking {
  animation: blink 0.3s ease-in-out 3;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.05);
  }
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
```

### Stop Button JavaScript Implementation
```javascript
function stopDispensing() {
  if (dispensingInterval) {
    // Add blinking animation
    stopButton.classList.add('blinking');

    // After animation (3 blinks × 0.3s = 0.9s), stop dispensing
    setTimeout(() => {
      clearInterval(dispensingInterval);
      dispensingInterval = null;
      stopButton.classList.remove('blinking');
      finishDispensing();
    }, 900);
  }
}
```

### Best Practices
- Always link `controls.css` before concept-specific CSS
- Maintain consistent spacing and padding
- Use smooth transitions for all interactive elements
- Keep dispensing animation at 5% progress per 100ms interval
- Reset customization options when switching products
- Update credit display in real-time
- Disable buttons when appropriate (insufficient credit, during dispensing)

### Testing
- Use the +0.50€ button to test credit functionality
- Test insufficient credit state (red credit value, disabled button)
- Test dispensing animation and stop button
- Test change/resto calculation and display
- Verify navigation between concepts works correctly
