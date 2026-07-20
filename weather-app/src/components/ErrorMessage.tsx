import { AlertTriangle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="bg-white/15 backdrop-blur-xl border border-red-300/30 rounded-[32px] shadow-2xl p-8">

      <div className="flex flex-col items-center text-center">

        <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">

          <AlertTriangle
            size={34}
            className="text-red-300"
          />

        </div>

        <h2 className="mt-5 text-2xl font-bold text-white">
          Something went wrong
        </h2>

        <p className="mt-2 text-white/80">
          {message}
        </p>

      </div>

    </div>
  );
};

export default ErrorMessage;