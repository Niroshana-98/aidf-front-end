import { CheckCircle } from "lucide-react";

export const SuccessHeader = () => (
  <div className="text-center mb-8">
    <div className="relative inline-block">
      <div className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
      <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
        <CheckCircle className="w-14 h-14 text-white" strokeWidth={2.5} />
      </div>
    </div>
    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
      Booking Confirmed!
    </h1>
    <p className="text-gray-600 text-lg">
      Your reservation is all set. Get ready for an amazing stay!
    </p>
  </div>
);