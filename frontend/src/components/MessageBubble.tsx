import type { Message } from '@/lib/types';
import { Logo } from './Logo';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end px-4 py-1">
        <div className="max-w-[70%] rounded-2xl rounded-br-sm bg-sky-500 px-4 py-3 text-sm text-white shadow-sm">
          <p className="whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 px-4 py-1">
      {/* Logo avatar */}
      <div className="mt-0.5">
        <Logo size="sm" />
      </div>
      {/* Bubble */}
      <div
        className={`max-w-[75%] rounded-2xl rounded-tl-sm px-4 py-3 text-sm shadow-sm ${
          message.isError
            ? 'border border-red-200 bg-red-50 text-red-800'
            : 'border border-sky-100 bg-white text-slate-800'
        }`}
      >
        <p className="whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
        <p className="mt-1.5 text-right text-[11px] text-slate-400">
          {new Date(message.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}
