# Task Management Board

A modern, responsive task management application built with Ionic React, TypeScript, and Zustand for state management.

## Features

- **CRUD Operations**: Create, read, update, and delete tasks
- **Drag & Drop**: Move tasks between columns (To Do, In Progress, Review, Done)
- **Filtering & Search**: Filter by priority, assignee, and search by title/description
- **Persistent Storage**: Data persists in localStorage using Zustand middleware
- **Responsive Design**: Works on desktop and mobile devices
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Ionic React**: UI framework with mobile-first design
- **TypeScript**: Type-safe development
- **Zustand**: Lightweight state management with persistence
- **React Beautiful DnD**: Drag and drop functionality
- **Ionicons**: Icon library

## Project Structure

```
src/
├── components/          # React components
│   ├── TaskBoard.tsx   # Main board with drag & drop
│   ├── TaskCard.tsx    # Individual task card
│   ├── TaskForm.tsx    # Create/edit task form
│   └── FilterBar.tsx   # Search and filter controls
├── store/              # State management
│   └── taskStore.ts    # Zustand store with persistence
├── types/              # TypeScript interfaces
│   └── index.ts        # Type definitions
├── data/               # Data layer
│   └── dummyData.ts    # Initial dummy data
├── theme/              # Styling
│   └── variables.css   # CSS variables and custom styles
└── App.tsx             # Main application component
```

## Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Usage

### Creating Tasks

- Click the floating action button (+) to create a new task
- Fill in the task details (title, description, priority, assignee, due date, tags)
- Click "Create Task" to add the task

### Managing Tasks

- **Edit**: Click the edit icon on any task card
- **Delete**: Click the delete icon and confirm
- **Move**: Drag and drop tasks between columns
- **Filter**: Use the search bar and filter options to find specific tasks

### Task Status Columns

- **To Do**: New tasks that haven't been started
- **In Progress**: Tasks currently being worked on
- **Review**: Tasks ready for review or testing
- **Done**: Completed tasks

### Filtering Options

- **Search**: Search by task title or description
- **Priority**: Filter by task priority (Low, Medium, High, Urgent)
- **Assignee**: Filter by team member
- **Clear Filters**: Remove all active filters

## Data Persistence

The application uses Zustand with localStorage persistence:

- Data automatically saves to localStorage
- On first load, dummy data is loaded if localStorage is empty
- All changes persist across browser sessions

## State Management

The application uses Zustand for state management with the following features:

- **Persistence**: Automatic localStorage integration
- **Type Safety**: Full TypeScript support
- **Middleware**: Persist middleware for data storage
- **Actions**: CRUD operations, filtering, and task movement

## Responsive Design

The application is fully responsive:

- **Desktop**: 4-column layout with side-by-side columns
- **Mobile**: Single column layout with stacked cards
- **Tablet**: Adaptive layout based on screen size

## Development

### Adding New Features

1. Define TypeScript interfaces in `src/types/index.ts`
2. Update the Zustand store in `src/store/taskStore.ts`
3. Create React components in `src/components/`
4. Add styling to `src/theme/variables.css`

### State Management Best Practices

- All state changes go through Zustand actions
- Use TypeScript interfaces for type safety
- Implement proper error handling
- Test persistence functionality

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this project for learning and development purposes.
