# Tailwind CSS v4 Simple Notes

## 1. **Dark Mode**
To add **dark mode** styles in Tailwind, use `@custom-variant` and target the `.dark` class.

**Example**:
```css
@custom-variant dark (&:where(.dark, .dark *));

Purpose:
This targets elements with the .dark class for dark mode styles.

## 2. Base Layer
The base layer defines global styles like fonts, text sizes, and other basic settings.

Example:

@layer base {
  h2 {
    @apply text-2xl text-gray-800;
  }
}

Purpose:
Apply global styles to elements (like heading h2).

3. Component Layer
The component layer defines reusable UI components like buttons, cards, etc.

Example:


@layer components {
  .card {
    @apply bg-blue-500 text-white p-6 rounded-lg;
  }
}

Purpose:
Define styles for reusable components (e.g., .card).

4. Utility Layer
The utility layer contains individual Tailwind utility classes for specific styles like padding, colors, and layout.

Example:


@utility flex-middle {
  @apply flex items-center justify-center;
}

Purpose:
Create reusable utilities (like flex-middle to center content).

5. @apply for Reusability
Use @apply to group Tailwind utilities into custom classes for easy reuse.

Example:


@layer components {
  .btn {
    @apply py-2 px-4 bg-blue-500 text-white rounded-lg;
  }
}

Purpose:
Reuse button styles (.btn) throughout your project.

Summary
Dark Mode: Use @custom-variant with .dark for dark mode styling.

Base Layer: Define global styles for elements (e.g., h2).

Component Layer: Create reusable UI components (e.g., .card).

Utility Layer: Define utility classes (e.g., flex-middle).

@apply: Group utilities for reuse in custom classes.


