"use client";

import { useState } from "react";
import { Copy, ExternalLink, Check, Search } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface TokenizedStock {
  id: string;
  name: string;
  symbol: string;
  tokenSymbol: string;
  contractAddress: string;
  category: string;
}

interface TokenizedStocksTableProps {
  stocks: TokenizedStock[];
}

const TokenizedStocksTable = ({ stocks }: TokenizedStocksTableProps) => {
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStocks = stocks.filter(
    (stock) =>
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.tokenSymbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = (address: string, stockId: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(stockId);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  return (
    <div id="stocks-table" className="w-full max-w-7xl mx-auto px-4 pt-4 pb-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          All Tokenized Stocks
        </h2>
        <p className="text-gray-600">
          Browse contract addresses for all 103 tokenized stocks and ETFs on Ondo Finance
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Search by name, symbol, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Stock Name
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Category
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Token Symbol
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Contract Address
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredStocks.map((stock) => (
              <motion.tr
                key={stock.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">{stock.name}</span>
                    <span className="text-xs text-gray-500">{stock.symbol}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                    stock.category === "ETF" 
                      ? "bg-purple-100 text-purple-800" 
                      : "bg-blue-100 text-blue-800"
                  )}>
                    {stock.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {stock.tokenSymbol}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-700">
                      {stock.contractAddress.slice(0, 6)}...
                      {stock.contractAddress.slice(-4)}
                    </code>
                    <button
                      onClick={() => copyToClipboard(stock.contractAddress, stock.id)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      title="Copy address"
                    >
                      {copiedAddress === stock.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-gray-500" />
                      )}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center space-x-2">
                    <a
                      href={`https://app.ondo.finance/assets/${stock.tokenSymbol.toLowerCase()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md",
                        "bg-black text-white hover:bg-gray-800 transition-colors"
                      )}
                    >
                      View in App
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                    <a
                      href={`https://etherscan.io/address/${stock.contractAddress}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md",
                        "border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                      )}
                    >
                      Etherscan
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredStocks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No stocks found matching your search.</p>
        </div>
      )}

      {/* Results count */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredStocks.length} of {stocks.length} tokenized stocks
      </div>
    </div>
  );
};

export { TokenizedStocksTable };