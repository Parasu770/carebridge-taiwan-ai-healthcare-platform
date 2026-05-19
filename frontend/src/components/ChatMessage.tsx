type ChatMessageProps = {
  role: "user" | "assistant";
  message: string;
};

export default function ChatMessage({ role, message }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-3xl px-5 py-4 shadow-sm ${
          isUser
            ? "bg-blue-700 text-white"
            : "bg-white text-slate-800 border border-slate-200"
        }`}
      >
        <p className="whitespace-pre-line text-sm leading-7">{message}</p>
      </div>
    </div>
  );
}