# Demo Panel Component

An interactive, terminal-style demo panel with live state updates, collapsible sections, and full accessibility support.

## Features

### 1. Terminal-Style UI
- Mimics a terminal window with macOS-style traffic light buttons
- Monospace font (JetBrains Mono) for authentic terminal appearance
- Dark theme with carefully selected colors

### 2. Live State Updates
- Simulates system initialization with timed state transitions
- Uses React hooks (`useState`, `useEffect`) for state management
- Automatically progresses through steps with configurable timing
- Smooth animations between state changes

### 3. Status Indicators
- Visual status indicators with color coding:
  - **Idle**: Muted gray (before execution)
  - **Running**: Pulsing cyan/accent color (in progress)
  - **Success**: Green (completed successfully)
  - **Error**: Red (failed - prepared for future use)

### 4. Collapsible Panels
- Expandable detail sections for each step
- Smooth height transitions with CSS
- Arrow indicator rotates on expand/collapse

### 5. Keyboard Accessibility
Full keyboard control for collapsible panels:
- **Enter** or **Space**: Toggle open/close
- **Right Arrow**: Expand panel
- **Left Arrow**: Collapse panel
- Focus states with visible ring indicators

### 6. Reduced Motion Support
- All animations respect `prefers-reduced-motion` media query
- Automatically reduces animation duration and iterations
- Configured globally in `globals.css`

## Component Structure

```
DemoPanel (main container)
├─ StatusIndicator (for each step)
│  └─ CollapsiblePanel (optional details)
│     └─ Detail items
└─ Completion message
```

## Usage

```tsx
import DemoPanel from '@/components/DemoPanel';

export default function Page() {
  return <DemoPanel />;
}
```

## Accessibility Features

- **ARIA attributes**: 
  - `aria-expanded` on toggle buttons
  - `aria-controls` linking buttons to content
  - `aria-label` on status indicators
  - `role="status"` for live status updates

- **Keyboard Navigation**:
  - All interactive elements are keyboard accessible
  - Clear focus indicators
  - Logical tab order

- **Screen Reader Support**:
  - Semantic HTML structure
  - Descriptive ARIA labels
  - Status updates announced to screen readers

## Animation Timing

- Initial delay: 500ms
- Step transition: 1200ms per step
- Substep delay: 300ms
- Fade-in animations: 400ms
- Collapsible transitions: 300ms
- Delays are staggered for smooth sequential appearance

## Customization

To modify the demo steps, edit the `steps` state in `DemoPanel.tsx`:

```tsx
const [steps, setSteps] = useState<Step[]>([
  {
    id: 'unique-id',
    label: 'Step description',
    status: 'idle',
    details: ['Optional', 'detail', 'items'],
  },
  // ... more steps
]);
```
