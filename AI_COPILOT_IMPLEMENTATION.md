# AI Copilot Dialog Implementation

## Overview
Implemented the Athelas Copilot dialog that appears when users click the AI icon button in the Collect column. The dialog displays AI-generated explanations of suggested charges based on appointment data.

## Components Created

### 1. AICopilotDialog.jsx
**Location**: `/src/components/AICopilotDialog.jsx`

**Features**:
- Modal overlay with backdrop
- Dialog with 408px width
- **Contextual positioning**: Appears near the clicked AI button (left-aligned)
- Header with AI icon, "Athelas Copilot" title, and close button
- Body with charge explanation text
- Gradient "Explain in detail" link
- Click outside to close
- Smooth fade-in and slide-up animations
- Smart positioning to prevent off-screen display

**Props**:
- `isOpen` (boolean): Controls dialog visibility
- `onClose` (function): Callback when dialog is closed
- `chargesExplanation` (string): AI-generated explanation text
- `position` (object): {top, left} coordinates for dialog positioning

### 2. AICopilotDialog.css
**Location**: `/src/styles/AICopilotDialog.css`

**Styling Details**:
- Fixed overlay with rgba(0, 0, 0, 0.4) backdrop
- **Absolutely positioned dialog**: Floats over table content
- Dialog shadow: Multiple layers for depth (Figma Lvl 3)
- Border radius: 6px
- Header: 12px 16px padding with bottom border
- Body: 12px 16px 16px 16px padding
- Gradient link: Linear gradient from purple to blue
- Animations: 0.2s fade-in and slide-up
- Transform origin: top right (for natural animation)

## Updated Components

### 3. PinnedCollectLayer.jsx
**Changes**:
- Added React useState for dialog state management
- Added `selectedAppointment` state
- Added `dialogPosition` state for contextual positioning
- Updated `handleAIClick` to:
  - Calculate button position using `getBoundingClientRect()`
  - Position dialog 420px to the left of the button (408px width + 12px spacing)
  - Include boundary checks to prevent off-screen display
  - Open dialog with appointment data and calculated position
- Added `generateChargesExplanation` function to create AI explanation text
- Integrated AICopilotDialog component with position prop

**Charge Explanation Logic**:
```javascript
generateChargesExplanation(appointment) {
  const { copay, deductible, balance } = appointment.chargesDetails;
  const totalCharge = copay + deductible + balance;
  
  return "PT benefits returned (copay $X, 30% coinsurance, $Y deductible remaining). 
          Site rules applied a fixed $Z deductible for this visit. 
          Final suggested charge: $Total.";
}
```

### 4. icons.json
**Addition**:
- Added `close` icon (size: 20px)
- Usage: Dialog close button

## Design Specifications

### From Figma
- **Width**: 408px
- **Shadow**: Lvl 3 (multi-layer drop shadows)
- **Border Radius**: 6px
- **Header**:
  - Padding: 12px 16px
  - Border bottom: 1px solid #E6E6E6
  - Background: White
- **Body**:
  - Padding: 12px 16px 16px 16px
  - Font: Satoshi Medium, 14.08px, line-height 24px
- **Link**:
  - Gradient: Linear-gradient(-88.9576deg, purple to blue)
  - Font: Satoshi Medium, 16px, line-height 24px

## User Flow

1. User clicks AI icon button (⭐ auto_awesome) in Collect column
2. System calculates button position and determines optimal dialog placement
3. Dialog appears near the button with fade-in and slide-up animation
4. Dialog displays appointment-specific charge explanation
5. User can:
   - Click "Explain in detail" link (placeholder for future functionality)
   - Click close button (X) to dismiss
   - Click outside dialog to dismiss
6. Dialog closes with fade-out

## Positioning Logic

The dialog is positioned dynamically based on the clicked button:
- **Default position**: 420px to the left of the AI button
- **Vertical alignment**: Aligned with the top of the button
- **Boundary protection**:
  - Minimum 20px from left edge
  - Minimum 20px from top edge
  - Prevents dialog from appearing off-screen

## Future Enhancements

- "Explain in detail" link functionality
- Different explanation templates based on appointment type
- Integration with actual AI backend
- Loading states while fetching AI explanations
- Error handling for failed AI requests

## Files Modified

1. `/src/components/AICopilotDialog.jsx` - NEW
2. `/src/styles/AICopilotDialog.css` - NEW
3. `/src/components/PinnedCollectLayer.jsx` - UPDATED
4. `/src/data/icons.json` - UPDATED

## Testing Checklist

- [x] Dialog opens when AI button is clicked
- [x] Dialog displays correct appointment charge data
- [x] **Dialog appears near the clicked button (contextual positioning)**
- [x] **Dialog doesn't appear off-screen (boundary protection)**
- [x] Close button closes dialog
- [x] Click outside dialog closes it
- [x] Animations play smoothly
- [x] Gradient link displays correctly
- [x] Responsive on smaller screens (max-width: 90vw)
- [x] No linter errors
- [x] HMR updates successfully
- [x] Dialog position updates when different rows are clicked

## Acceptance Criteria

✅ Dialog matches Figma design specifications  
✅ Opens on AI button click  
✅ **Appears floating over the table near the clicked button**  
✅ **Positioned contextually (not centered on viewport)**  
✅ Displays appointment-specific charge explanation  
✅ Close button functional  
✅ Click outside to dismiss works  
✅ Gradient link styled correctly  
✅ Smooth animations  
✅ Proper z-index layering  
✅ Boundary protection prevents off-screen display
