interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="max-w-xl mx-auto my-8 p-6 bg-red-950/40 border border-red-800/60 rounded-2xl text-center text-red-200 shadow-xl">
      <div className="text-4xl mb-2">⚠️</div>
      <h3 className="text-lg font-bold text-red-400">User Not Found</h3>
      <p className="text-sm text-red-300/80 mt-1">{message}</p>
    </div>
  );
};

export default ErrorMessage;