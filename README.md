# Desent Workspace Designer

Interactive Workspace Designer built for the Desent Solutions coding challenge.

## 🚀 The Approach (How I Built This)

At Desent, you mentioned you value "creatives, builders, and entrepreneurs" who focus on the end result rather than just writing code like robots. I took that to heart.

My workflow started with AI. I brainstormed the initial architecture and state management constraints with an AI assistant. However, knowing that most candidates would use AI to generate standard boilerplate, I decided to take an entrepreneurial shortcut. I conducted a competitive analysis by searching GitHub for "monisrent" to see how past or current applicants tackled this exact challenge. 

I found a solid foundational repository (`https://github.com/sirSyarif/monis-rent`) and decided to apply the **ATM Strategy** (Amati, Tiru, Modifikasi / Observe, Imitate, Modify). Instead of spending 4–8 hours reinventing a 2D drag-and-drop grid from scratch, I used that repo as a base springboard. From there, I completely overhauled the UI/UX, revamped the visual branding, integrated a more robust state handling system, and polished the interactive "game-like" vibe to ensure the final product actually feels fun and user-centric.

## 🛠️ Tech Choices

- **Next.js (App Router)**: Fast rendering, perfect standard for modern React apps.
- **Tailwind CSS**: Rapid styling to create a clean, modern, and engaging user interface.
- **Zustand**: Handles the complex global state of selected items, prices, and positions without the heavy boilerplate of Redux.
- **@dnd-kit/core**: Provides robust physics and drag-and-drop primitives for the canvas.
- **Framer Motion**: Adds fluid micro-interactions and transitions when items are placed or swapped.

## 🔧 What I'd Improve With More Time

1. **3D Canvas (Three.js/React Three Fiber)**: 2D overlays are great for a quick MVP, but a true 3D orbital viewer where users can rotate their setup would be a game-changer.
2. **Freestyle Placement Constraints**: Allow arbitrary item rotation and stricter collision detection so items don't overlap awkwardly.
3. **Checkout Integration**: Plug the final payload directly into a real payment processor (like Stripe) or a CRM to create a seamless end-to-end rental flow.

## 📦 Getting Started

First, install the dependencies:
\`\`\`bash
npm install
\`\`\`

Then, run the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.