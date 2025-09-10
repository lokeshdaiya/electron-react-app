# Electron React App

A modern desktop application built with Electron, React, Vite, and sql.js, following SOLID principles and separation of concerns.

## Features

- **Electron**: Cross-platform desktop application framework
- **React**: Modern UI library with hooks and functional components
- **Vite**: Fast build tool and development server
- **TypeScript**: Type-safe development
- **sql.js**: SQLite database compiled to JavaScript
- **ESLint**: Code linting and formatting
- **Husky**: Git hooks for code quality
- **IPC Communication**: Type-safe communication between main and renderer processes

## Architecture

The project follows SOLID principles and separation of concerns:

### Main Process (src/main/)
- **main.ts**: Application entry point and window management
- **database/**: Repository pattern for database operations
- **services/**: Business logic services (WindowManager)
- **ipc/**: IPC handlers for communication with renderer

### Renderer Process (src/renderer/)
- **components/**: React components (TitleBar, UserList, UserForm)
- **hooks/**: Custom React hooks (useDatabase)
- **services/**: Frontend services

### Shared (src/shared/)
- **types.ts**: Shared TypeScript interfaces and types

### Preload (src/preload/)
- **preload.ts**: Secure bridge between main and renderer processes

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   `ash
   npm install
   `

3. Initialize Husky:
   `ash
   npm run prepare
   `

### Development

Start the development server:
`ash
npm run dev
`

This will start both the Vite development server and Electron application.

### Building

Build for production:
`ash
npm run build
`

Create distributable packages:
`ash
npm run build:all
`

### Scripts

- 
pm run dev: Start development mode
- 
pm run build: Build the application
- 
pm run lint: Run ESLint
- 
pm run lint:fix: Fix ESLint issues
- 
pm run type-check: Run TypeScript type checking

## Database

The application uses sql.js for local data storage. The database file is created automatically in the user's data directory.

### User Management
- Create, read, update, and delete users
- Email validation and unique constraints
- Automatic timestamps for created/updated dates

## Security

- Context isolation enabled
- Node integration disabled in renderer
- Secure IPC communication through preload script
- Type-safe API exposure to renderer process

## Project Structure

`
src/
 main/           # Electron main process
    database/   # Database repositories
    ipc/        # IPC handlers
    services/   # Business services
    main.ts     # Main entry point
 renderer/       # React application
    components/ # React components
    hooks/      # Custom hooks
    services/   # Frontend services
 shared/         # Shared types and constants
 preload/        # Preload scripts
`

## Contributing

1. Follow the existing code style
2. Run 
pm run lint before committing
3. Ensure type checking passes with 
pm run type-check
4. Write meaningful commit messages

## License

MIT License
