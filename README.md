# Friendly Chat Widget

A modern, responsive chat widget built with React, TypeScript, and Tailwind CSS. This project provides an interactive chatbot interface that can be easily integrated into any website.

## Features

- **Interactive Chat Interface**: Real-time chat with typing indicators and quick replies.
- **Responsive Design**: Optimized for desktop and mobile devices.
- **Customizable**: Easily configurable chat responses and styling.
- **TypeScript Support**: Fully typed for better development experience.
- **Modern UI**: Built with shadcn-ui components and Tailwind CSS.

## Technologies Used

- **Vite**: Fast build tool and development server.
- **React**: Component-based UI library.
- **TypeScript**: Typed JavaScript for better code quality.
- **Tailwind CSS**: Utility-first CSS framework.
- **shadcn-ui**: Modern UI components built on Radix UI.
- **React Router**: Client-side routing.
- **Framer Motion**: Animation library for smooth interactions.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/DivanshiJain2005/Chatbot-Widget.git
   cd chatbot-widget
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:8080` (or the port shown in the terminal).

## Usage

The chat widget is rendered on the main page (`/`). You can interact with it by:

- Typing messages in the input field.
- Clicking on quick reply buttons for predefined responses.
- Viewing chat history and responses.

### Customization

- **Chat Responses**: Edit `src/components/chatbot/chatResponses.ts` to customize bot replies.
- **Styling**: Modify Tailwind classes in component files or update `tailwind.config.ts`.
- **Components**: Customize individual components in `src/components/chatbot/`.

## Scripts

- `npm run dev`: Start development server.
- `npm run build`: Build for production.
- `npm run preview`: Preview production build.
- `npm run lint`: Run ESLint.
- `npm run test`: Run tests with Vitest.

## Project Structure

```
src/
├── components/
│   └── chatbot/
│       ├── ChatBubble.tsx
│       ├── ChatHeader.tsx
│       ├── ChatInput.tsx
│       ├── ChatWidget.tsx
│       ├── QuickReplies.tsx
│       ├── TypingIndicator.tsx
│       ├── chatResponses.ts
│       └── types.ts
├── pages/
│   └── Index.tsx
├── lib/
│   └── utils.ts
├── App.tsx
└── main.tsx
```

## License

This project is licensed under the MIT License.
