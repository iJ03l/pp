import React from 'react';
import { Header } from '../components/Header';
import { useUser } from '../context/UserContext';
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle } from 'lucide-react';
export function Transactions() {
  const {
    transactions
  } = useUser();
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-400" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-400" />;
      default:
        return null;
    }
  };
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  return <div className="flex flex-col w-full min-h-screen bg-gray-950">
      <Header />
      <main className="flex-1 px-4 py-8 max-w-6xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-white mb-8">
          Transaction History
        </h1>
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
          {transactions.length === 0 ? <div className="p-12 text-center">
              <Clock className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">No transactions yet</p>
              <p className="text-gray-500 text-sm">
                Your transaction history will appear here
              </p>
            </div> : <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Token
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Price
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {transactions.map(transaction => <tr key={transaction.id} className="hover:bg-gray-800/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {transaction.type === 'buy' ? <ArrowUpRight className="h-5 w-5 text-green-400" /> : <ArrowDownLeft className="h-5 w-5 text-red-400" />}
                          <span className={`capitalize ${transaction.type === 'buy' ? 'text-green-400' : 'text-red-400'}`}>
                            {transaction.type}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-white font-medium">
                            {transaction.tokenName}
                          </p>
                          <p className="text-gray-400 text-sm">
                            {transaction.tokenSymbol}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        {transaction.amount}
                      </td>
                      <td className="px-6 py-4 text-right text-white">
                        ${transaction.price.toFixed(4)}
                      </td>
                      <td className="px-6 py-4 text-right text-white font-medium">
                        ${transaction.totalCost.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">
                        {formatDate(transaction.timestamp)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {getStatusIcon(transaction.status)}
                          <span className={`capitalize text-sm ${transaction.status === 'completed' ? 'text-green-400' : transaction.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`}>
                            {transaction.status}
                          </span>
                        </div>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>}
        </div>
      </main>
    </div>;
}