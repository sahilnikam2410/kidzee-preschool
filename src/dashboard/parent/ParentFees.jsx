import { feesData } from '../../data/dashboardData';

export default function ParentFees() {
  const fees = feesData.filter(f => f.studentId === 1);
  const totalPaid = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalPending = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</div>
          <p className="text-sm text-gray-500 mt-1">Total Paid</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-red-600">₹{totalPending.toLocaleString()}</div>
          <p className="text-sm text-gray-500 mt-1">Pending</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-sky-600">₹{(totalPaid + totalPending).toLocaleString()}</div>
          <p className="text-sm text-gray-500 mt-1">Total Fees</p>
        </div>
      </div>

      {/* Fee records */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Fee Records</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {fees.map((fee) => (
            <div key={fee.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div>
                <p className="font-semibold text-gray-800">{fee.type}</p>
                <p className="text-xs text-gray-500">{fee.month} | Due: {fee.dueDate}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800">₹{fee.amount.toLocaleString()}</p>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  fee.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {fee.status === 'paid' ? `Paid ${fee.paidDate}` : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pay button for pending */}
      {totalPending > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-center justify-between">
          <div>
            <p className="font-bold text-amber-800">Pending Payment: ₹{totalPending.toLocaleString()}</p>
            <p className="text-sm text-amber-600">Due on {fees.find(f => f.status === 'pending')?.dueDate}</p>
          </div>
          <button className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm cursor-pointer transition-all">
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
}
