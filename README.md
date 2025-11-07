# React Component Library - Test Assessment

A Storybook-based UI component system built with React, TypeScript, and Vite.

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd "the React component library"
```

2. Install dependencies:

```bash
npm install
```

3. Start Storybook:

```bash
npm run storybook
```

Storybook will be available at `http://localhost:6006`

## 📚 Component Overview

### 1. Input Component

Smart input component with password visibility toggle and clearable functionality.

**Features:**

- Multi-type support (text, password, number, email)
- Password visibility toggle (eye icon)
- Clearable input (X button)
- Error state display
- Label support

**Props:**

- `type`: Input type (text, password, number, email)
- `clearable`: Boolean to show clear button
- `label`: Optional label text
- `error`: Optional error message
- All standard HTML input attributes

### 2. Toast Component

Notification component that appears at the bottom right with auto-dismiss and smooth animations.

**Features:**

- Auto-dismiss after specified duration
- Fade and slide transitions (Framer Motion)
- Multiple types (success, error, info, warning)
- Optional manual close button
- Support for multiple simultaneous toasts

**Props:**

- `message`: Toast message text
- `type`: Toast type (success, error, info, warning)
- `duration`: Auto-dismiss duration in milliseconds (0 = no auto-dismiss)
- `showCloseButton`: Boolean to show close button
- `onClose`: Callback when toast is closed

### 3. Sidebar Menu Component

Nested menu component with sliding animation from the right.

**Features:**

- Slide-in animation from right (Framer Motion)
- Nested submenus (accordion style)
- Closes when background is clicked
- Optional icons for menu items
- Expandable/collapsible items

**Props:**

- `isOpen`: Boolean to control open/closed state
- `onClose`: Callback when menu should close
- `items`: Array of menu items
- `title`: Optional menu title

**Menu Item Structure:**

```typescript
{
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
  onClick?: () => void;
}
```

## 📸 Screenshots

### Input Component

#### Default Input

![Input Default](./screenshots/input-default.png)

#### Password with Toggle

![Input Password](./screenshots/input-password.png)

#### Clearable Input

![Input Clearable](./screenshots/input-clearable.png)

#### Input with Error

![Input Error](./screenshots/input-error.png)

#### React Hook Form Integration

![Input React Hook Form](./screenshots/input-react-hook-form.png)

### Toast Component

#### Success Toast

![Toast Success](./screenshots/toast-success.png)

#### Error Toast

![Toast Error](./screenshots/toast-error.png)

### Sidebar Menu Component

#### Closed State

![Sidebar Closed](./screenshots/sidebar-closed.png)

#### Open with Nested Items

![Sidebar Open](./screenshots/sidebar-open.png)

#### Two-Level Nested

![Sidebar Nested](./screenshots/sidebar-nested.png)
