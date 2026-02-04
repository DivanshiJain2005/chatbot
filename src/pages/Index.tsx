import { ChatWidget } from '@/components/chatbot/ChatWidget';

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary">AmplifyEase</h1>
        <p className="text-lg text-muted-foreground mt-2">Amplify your business with AI</p>
      </div>
      <ChatWidget />
    </div>
  );
};

export default Index;
