import { Shield, CheckCircle } from "lucide-react";

export const PaymentSummary = ({ totalAmount }) => (
  <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl p-6 border-2 border-green-300 mb-6">
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center">
        <Shield className="w-6 h-6 text-green-700 mr-2" />
        <span className="text-lg font-semibold text-gray-900">Payment Complete</span>
      </div>
      <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
        Paid
      </div>
    </div>
    <div className="flex justify-between items-end">
      <div>
        <p className="text-sm text-gray-600 mb-1">Total Amount Paid</p>
        <p className="text-3xl font-bold text-green-700">${totalAmount}</p>
      </div>
      <CheckCircle className="w-8 h-8 text-green-600" />
    </div>
  </div>
);