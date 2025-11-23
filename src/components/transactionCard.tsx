import type { Transaction } from "../types/Transaction";

interface TransactionCardProps {
  transaction: Transaction;
}

export default function TransactionCard({ transaction }: TransactionCardProps) {
  return (
    <li className="border border-gray-200 rounded-md p-4">
      <h1 className="text-xl font-bold">{transaction.description}</h1>
      <p className="text-sm text-gray-500">{transaction.amount}</p>
      <p className="text-sm text-gray-500">{transaction.date}</p>
    </li>
  );
}
