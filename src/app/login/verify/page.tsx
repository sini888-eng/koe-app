export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white font-bold text-2xl mb-6 shadow-lg">
          声
        </div>
        <div className="text-4xl mb-4">📧</div>
        <h1 className="text-xl font-bold text-gray-900 mb-2">メールをご確認ください</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          ログインリンクをお送りしました。
          <br />
          メール内のリンクをクリックしてください。
          <br />
          <span className="text-xs text-gray-400 mt-2 block">
            届かない場合は迷惑メールフォルダをご確認ください。
          </span>
        </p>
      </div>
    </div>
  );
}
