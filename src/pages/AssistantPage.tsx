import { useEffect, useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { assistantConversation } from '@/data/mockData';
import { sendAssistantMessage } from '@/services/mockApi';
import { ChatMessage } from '@/types';

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(assistantConversation);
  const [message, setMessage] = useState('Explain the highest-risk alerts from today.');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  async function submit() {
    if (!message.trim()) return;
    const userMessage: ChatMessage = { id: `u-${Date.now()}`, role: 'user', content: message, createdAt: 'Now' };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setMessage('');
    const response = await sendAssistantMessage(userMessage.content);
    setMessages((prev) => [...prev, response]);
    setLoading(false);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
      <Card className="p-5">
        <div className="flex items-center gap-2 text-cyber-blue"><Sparkles className="h-4 w-4" />Suggested prompts</div>
        <div className="mt-4 space-y-2">
          {[
            'Summarize the highest-risk alerts from today.',
            'Explain why this URL is suspicious.',
            'Draft an incident summary for leadership.',
          ].map((prompt) => (
            <button key={prompt} onClick={() => setMessage(prompt)} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left text-sm text-slate-300 transition hover:bg-white/[0.06]">
              {prompt}
            </button>
          ))}
        </div>
      </Card>

      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">AI Assistant</h1>
        <Card className="flex h-[70vh] flex-col p-0">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((item) => (
              <div key={item.id} className={`max-w-3xl rounded-2xl px-4 py-3 ${item.role === 'user' ? 'ml-auto bg-cyber-blue/15 text-white' : 'bg-white/5 text-slate-200'}`}>
                <p className="text-sm leading-6">{item.content}</p>
                {item.citations ? <p className="mt-2 text-xs text-slate-400">Sources: {item.citations.join(' • ')}</p> : null}
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 p-4">
            <div className="flex gap-3">
              <input className="cyber-input flex-1" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask a cybersecurity question..." />
              <Button onClick={submit} disabled={loading}><Send className="h-4 w-4" /> {loading ? 'Sending' : 'Send'}</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
