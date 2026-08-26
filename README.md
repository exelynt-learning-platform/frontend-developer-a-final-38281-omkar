# Employee Management App

A production-quality HR dashboard built with **React 19 + TypeScript**, **Redux Toolkit**, and **Material UI** on a Vite scaffold.

---

## ✨ Features

| Category | Details |
|---|---|
| **CRUD** | Create, Read, Update, Delete employees with confirmation dialogs |
| **Search** | Search by Employee ID with "not found" handling |
| **Form** | Pre-populated edit form, react-hook-form + Yup validation |
| **State** | Redux Toolkit + `createEntityAdapter` for normalized state |
| **API** | Axios + MockAPI.io (configurable) |
| **UI** | Material UI v6 with a custom dark theme |
| **UX** | Loading skeletons, empty states, error alerts, toast notifications |
| **Tests** | Vitest + RTL — API, Redux, validation, form interaction |
| **Design** | Dark glassmorphism aesthetic, gradient accents, micro-animations |

---

## 🏗️ Architecture

```
Smart / Dumb Component Pattern
┌─────────────────────────────┐
│     EmployeePage (Smart)     │  ← Owns Redux dispatch + selectors
│  ┌─────────────────────────┐│
│  │  EmployeeSearch (Dumb)  ││  ← Controlled search input
│  │  EmployeeTable  (Dumb)  ││  ← Data table, edit/delete actions
│  │  EmployeeForm   (Dumb)  ││  ← Modal form, create/edit
│  └─────────────────────────┘│
└─────────────────────────────┘
```

### Project Structure

```text
src/
├── api.ts              # Axios functions for MockAPI endpoints
├── store.ts            # Redux store, slices, thunks, selectors
├── hooks.ts            # Typed useAppDispatch / useAppSelector
├── types.ts            # TypeScript interfaces
├── validation.ts       # Yup validation schema
├── App.tsx             # Root: Redux Provider + MUI ThemeProvider
├── main.tsx            # React entry point
├── index.css           # Global styles + Inter font
├── components/
│   ├── EmployeeForm.tsx    # Dumb: Modal form with validation
│   ├── EmployeeSearch.tsx  # Dumb: Controlled search bar
│   └── EmployeeTable.tsx   # Dumb: Data table with skeleton/empty/error states
├── pages/
│   └── EmployeePage.tsx    # Smart: Main page container
└── tests/
    ├── setup.ts
    ├── api.test.ts
    ├── store.test.ts
    ├── validation.test.ts
    └── components/
        └── EmployeeForm.test.tsx
```

---

## 🚀 Setup

### 1. Prerequisites
- Node.js ≥ 20.19 (22+ recommended for full compatibility)
- npm ≥ 10

### 2. Install

```bash
npm install
```

> **Note**: You may see `EBADENGINE` warnings on Node 20.16. These are non-fatal — the app and tests run fine.

### 3. Configure MockAPI

The app uses [MockAPI.io](https://mockapi.io) as its backend. By default it points to a pre-configured project.

**To use your own MockAPI project:**

1. Create a free account at [mockapi.io](https://mockapi.io)
2. Create a new project and add two resources:
   - `employees` — fields: `name`, `email`, `department`, `position`, `salary`, `country`, `hireDate`, `status`
   - `countries` — fields: `name`, `code`
3. Copy your project base URL and update `src/api.ts`:
   ```ts
   const BASE_URL = 'https://<YOUR_PROJECT_ID>.mockapi.io/api/v1';
   ```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## 🧪 Testing

```bash
# Run all tests once
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage
```

### Test Coverage

| Suite | File | What's tested |
|---|---|---|
| API | `api.test.ts` | All CRUD endpoints, search found/not-found |
| Redux | `store.test.ts` | All thunks, clearSearch action, selectors |
| Validation | `validation.test.ts` | All field rules and boundary conditions |
| Components | `EmployeeForm.test.tsx` | Render, pre-population, cancel, validation errors |

---

## 🎨 Design System

- **Color palette**: Indigo/Violet gradient accents on a deep navy dark background
- **Typography**: Inter (Google Fonts)
- **Components**: MUI v6 with heavily customized dark theme overrides
- **Animations**: CSS `fadeIn` on table rows, MUI `Fade`/`Slide` on modals
- **Responsive**: Flexbox/Grid layout, `xs`/`sm`/`md` breakpoints

---

## 🛠️ Stack

| Tool | Version | Role |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6 | Type safety |
| Vite | 8 | Build tool + dev server |
| Redux Toolkit | 2 | State management |
| Material UI | 6 | Component library |
| react-hook-form | 7 | Form state |
| Yup | 1 | Schema validation |
| Axios | 1 | HTTP client |
| Vitest | 3 | Test runner |
| React Testing Library | 16 | Component testing |
