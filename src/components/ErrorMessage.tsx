interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="w-full max-w-lg mx-auto bg-red-50 border-2 border-red-200 rounded-2xl p-5 text-center">
      <div className="text-4xl mb-3">😕</div>
      <p className="text-red-700 font-medium text-lg">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl
                     transition-all duration-200 hover:shadow-lg active:scale-95"
        >
          🔄 נסו שוב
        </button>
      )}
    </div>
  );
}
