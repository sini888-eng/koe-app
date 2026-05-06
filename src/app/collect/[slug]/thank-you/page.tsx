import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          ありがとうございました！
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          ご回答を受け付けました。
          <br />
          貴重なお声をお寄せいただき、ありがとうございます。
        </p>
        <p className="text-center text-xs text-gray-300">
          Powered by <span className="font-medium">声 Koe</span>
        </p>
      </div>
    </div>
  );
}
