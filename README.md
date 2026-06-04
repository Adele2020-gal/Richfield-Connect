# Web Technology 512 Assignment — Richfield Connect
## Modern React Single-Page Application (SPA) with Task Management Dashboard

---

### 1. Student Credentials & Milestone Meta
* **Student Name & Surname**: Lethabo Khumalo *(Adjust as necessary)*
* **Student Number**: 524956 *(Adjust as necessary)*
* **Module Name & Code**: Web Technology 512 (WT512)
* **Assignment Title**: Richfield Connect Academic Social Platform & Responsive Task Board
* **Academic Institution**: Richfield Graduate Institute of Technology (Pty) Ltd

---

### 2. Brief Application Description
**Richfield Connect** is an exclusive, highly polished, institution-focused single-page application (SPA) custom-designed for Richfield students to connect, converse, collaborate on coursework modules, and manage their study assignments. 

In addition to fulfilling all core networking parameters (student registration, dynamic live-preview digital identity cards, posting questions, interactive dual-state liking, and deleting posts), Richfield Connect is equipped with a **Responsive Study Planner & Task Management Dashboard** which integrates seamless assignment schedules, priority trackers, status selectors, and real-time KPI metrics in compliance with student productivity standards.

---

### 3. Component Architecture & Responsibility Log
The application uses modular separation of concerns with no direct DOM manipulation. It employs React's unilateral data binding flow through states, actions, reducer schemas, and props:

* **`<AppProvider />`** (`src/context/AppContext.tsx`): Houses the global state machine utilizing the `useReducer` and `useEffect` Hook channels. Manages registered user profiles, social stream discussion queues, and assignment schedules. Coordinates hydration from and synchronization to browser `localStorage`.
* **`<App />`** (`src/App.tsx`): The entry-point bootstrap. Wraps the context, coordinates global routing hierarchies with `React Router v6`, and handles persistent outer page structures.
* **`<Navbar />`** (`src/components/Navbar.tsx`): Persistent header navigation. Operates dynamic routing links with active-state style feedback and displays live student registration indicators with dynamic initials avatars.
* **`<Home />`** (`src/components/Home.tsx`): Slogan landing page. Incorporates a bold hero panel, three distinct modular benefit highlight cards, interactive CTAs, and a responsive study planner showcase banner.
* **`<About />`** (`src/components/About.tsx`): Informational portal detailing Richfield's core purpose, contact matrices across Durban/Johannesburg/Pretoria/Cape Town, and five strictly enforced student code of conduct guidelines.
* **`<SignUpForm />`** (`src/components/SignUpForm.tsx`): A highly controlled, state-backed registration form. Implements numeric validations, specific local domain checks (`@`, `.com`, `.ac.za`), terms enforcement, and blur-bound instant error messages. 
* **`<ProfilePreview />`** (`src/components/ProfilePreview.tsx`): Instant companion panel rendered alongside the form. Receives parent state exclusively through props to update a virtual student ID badge with initials and tag collections.
* **`<Profile />`** (`src/components/Profile.tsx`): Dynamic scholar dashboard card. Reads context values to display verified profile statistics, avatar badges, and a custom posts-active counter.
* **`<Feed />`** (`src/components/Feed.tsx`): The master interactive hub. Deploys a responsive dual-tab workspace dividing study discussions from scheduled assignments. Restricts access and prompts registration if credentials are stale.
* **`<CreatePost />`** (`src/components/CreatePost.tsx`): Controlled textarea composer with validation to block empty comments.
* **`<Post />`** (`src/components/Post.tsx`): Indvidual post card managing interactive like toggling mechanisms and structured modal confirmations before unmounting posts.
* **`<TaskDashboard />`** (`src/components/TaskDashboard.tsx`): Comprehensive task scheduler with completion percent bars, priorities (low/medium/high), status column selection selectors, and delete triggers.
* **`<Footer />`** (`src/components/Footer.tsx`): Shared foot content showing module specs and copyright details.

---

### 4. Step-By-Step Commands to Run Locally
The system coordinates on standard node runtimes. Follow these steps to compile and boot:

```bash
# 1. Clone/extract the project directory and navigate to the root
cd react-example

# 2. Install all necessary dependencies (Vite, React, React Router, Tailwind, Lucide-React)
npm install

# 3. Mount the development server using local network host bindings
npm run dev
```
Once booted, open [http://localhost:3000](http://localhost:3000) or check the current preview tab to test.

---

### 5. Compiled External Resources & References
* **React & Hooks Documentation**: [https://react.dev](https://react.dev)
* **React Router v6 Navigation Guides**: [https://reactrouter.com](https://reactrouter.com)
* **Tailwind CSS Utility Styling Engine**: [https://tailwindcss.com](https://tailwindcss.com)
* **Lucide Icon Library**: [https://lucide.dev](https://lucide.dev)
* **Richfield Graduate Institute of Technology Website**: [https://www.richfield.ac.za](https://www.richfield.ac.za)
