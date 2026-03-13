# H & S Portfolio Documentation

Welcome to the documentation for your personal portfolio website. This app is built using **React**, **TypeScript**, and **Tailwind CSS**. 

Below is a guide on how the project is structured and how you can edit, update, or expand the website.

---

## 🏗️ Project Structure

All the code you'll want to modify lives inside the `src/` directory.

- **`src/pages/Index.tsx`**
  This is the main wrapper page for the whole website. It manages the website's background image, the floating color orbs, and handles the switching between the "Professional" and "Personal" tabs.
  
- **`src/components/Hero.tsx`**
  This file controls the top portion of the website. It contains the interlocking "H & S" monogram, your main headline ("Crafting systems..."), your bio paragraph, and the clickable navigation badges.

- **`src/components/ProfessionalTab.tsx`**
  This contains the grid layout and the three main cards: "Data Engineering", "Defense Innovation", and "The History Enthusiast".

- **`src/components/PersonalTab.tsx`**
  This contains the "Life & Pursuits" section featuring a responsive grid of smaller, glassmorphism-style cards for hobbies (Photography, Coffee, etc.).

---

## 🎨 How to Make Changes

### 1. Changing the Background Image
Open `src/pages/Index.tsx` and locate the `backgroundImage` style roughly around line 33. Replace the Unsplash URL with any image URL you prefer:
```tsx
style={{
  backgroundImage: "url('YOUR_NEW_IMAGE_URL_HERE')",
}}
```

### 2. Editing the Text & Bio
To change the main headline or the short bio underneath it, open `src/components/Hero.tsx`. Scroll down to the `<h1 ...>` and `<p ...>` tags and simply rewrite the text.

### 3. Modifying the Professional Cards
Open `src/components/ProfessionalTab.tsx`. Each card is wrapped in a `<div>` with an `id` (e.g., `id="data-engineering"`). Inside these divs, you will find:
- The title (e.g., `<h3>Data Engineering</h3>`)
- The description paragraph
- A list of skill tags (`['Python', 'SQL', 'Spark', 'Airflow']`). You can simply add or remove items from this array to update the tags shown on the UI.

### 4. Modifying the Personal Hobbies
Open `src/components/PersonalTab.tsx`. You will see a list of `<PlaceholderCard ... />` components. You can edit the `title` prop to whatever you like. 
If you want to change the icons, look at the imports at the very top of the file:
```tsx
import { Camera, Map, Coffee, Compass, Music, Palette } from 'lucide-react';
```
You can search for new icons at [Lucide Icons](https://lucide.dev/icons) and import them here to use in your cards.

---

## 🚀 How to Add New Content

### Adding a new Professional Section
1. Open `src/components/ProfessionalTab.tsx`.
2. Copy one of the existing card blocks (like the Defense Innovation card) and paste it below.
3. Give it a unique `id` (e.g., `id="new-skill"`).
4. Update the text, icon, and colors inside that block.
5. If you want a button to link to it from the top, open `src/components/Hero.tsx` and add a new `<Badge />` component under the existing ones:
```tsx
<Badge 
  icon={<YourIcon size={14} />} 
  text="New Skill" 
  onClick={() => onNavigate('new-skill')}
/>
```

### Adding a new Personal Hobby Card
1. Open `src/components/PersonalTab.tsx`.
2. Inside the grid `<div>`, add a new `<PlaceholderCard />`:
```tsx
<PlaceholderCard 
  icon={<YourIcon size={24} strokeWidth={1.5} />} 
  title="New Hobby" 
  color="bg-white/40 text-stone-600" 
  height="h-64"
/>
```

## 🛠️ Styling Information
This project extensively uses **Tailwind CSS**. The complex visual effects (like glassmorphism, glowing orbs, and blurs) are achieved using standard Tailwind utility classes like `backdrop-blur-md`, `bg-white/40`, `mix-blend-multiply`, and `animate-pulse`. If you want to change colors, look for classes starting with `text-`, `bg-`, or `border-` and change the color name (e.g., changing `rose-500` to `blue-500`).