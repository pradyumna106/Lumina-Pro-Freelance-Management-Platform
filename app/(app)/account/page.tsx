'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Plus, Search, Filter, MoreVertical, Download, TrendingUp } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const accountData = [
  { month: 'Jan', income: 4500, expenses: 1200, profit: 3300 },
  { month: 'Feb', income: 3200, expenses: 1800, profit: 1400 },
  { month: 'Mar', income: 5100, expenses: 1500, profit: 3600 },
  { month: 'Apr', income: 4800, expenses: 2200, profit: 2600 },
  { month: 'May', income: 5600, expenses: 1900, profit: 3700 },
  { month: 'Jun', income: 6200, expenses: 1250, profit: 4950 },
]

const clientLedger = [
  {
    id: 1,
    client: 'Acme Corp Global',
    balance: '$15,200.00',
    status: 'Credit',
    statusColor: 'bg-green-100 text-green-800',
    lastTransaction: 'Sep 15, 2023',
    paymentStatus: 'Current',
  },
  {
    id: 2,
    client: 'Nova Ventures',
    balance: '$8,750.00',
    status: 'Credit',
    statusColor: 'bg-green-100 text-green-800',
    lastTransaction: 'Sep 10, 2023',
    paymentStatus: 'Current',
  },
  {
    id: 3,
    client: 'Pixel Labs',
    balance: '$0.00',
    status: 'Settled',
    statusColor: 'bg-gray-100 text-gray-800',
    lastTransaction: 'Sep 05, 2023',
    paymentStatus: 'Paid',
  },
  {
    id: 4,
    client: 'Quantum 3',
    balance: '-$2,800.00',
    status: 'Debit',
    statusColor: 'bg-red-100 text-red-800',
    lastTransaction: 'Sep 01, 2023',
    paymentStatus: 'Overdue',
  },
  {
    id: 5,
    client: 'Frontier Tech',
    balance: '$4,100.00',
    status: 'Credit',
    statusColor: 'bg-green-100 text-green-800',
    lastTransaction: 'Aug 20, 2023',
    paymentStatus: 'Current',
  },
]

const transactionHistory = [
  {
    id: 1,
    date: 'Sep 18, 2023',
    client: 'Acme Corp',
    type: 'Invoice Paid',
    typeColor: 'bg-green-100 text-green-800',
    amount: '+$4,500.00',
    amountColor: 'text-green-600',
    reference: 'INV-2023-089',
  },
  {
    id: 2,
    date: 'Sep 15, 2023',
    client: 'Nova Ventures',
    type: 'Partial Payment',
    typeColor: 'bg-blue-100 text-blue-800',
    amount: '+$2,800.00',
    amountColor: 'text-green-600',
    reference: 'INV-2023-087',
  },
  {
    id: 3,
    date: 'Sep 12, 2023',
    client: 'Quantum 3',
    type: 'Expense Paid',
    typeColor: 'bg-orange-100 text-orange-800',
    amount: '-$1,150.00',
    amountColor: 'text-red-600',
    reference: 'EXP-001',
  },
  {
    id: 4,
    date: 'Sep 10, 2023',
    client: 'Pixel Labs',
    type: 'Invoice Paid',
    typeColor: 'bg-green-100 text-green-800',
    amount: '+$3,200.00',
    amountColor: 'text-green-600',
    reference: 'INV-2023-085',
  },
  {
    id: 5,
    date: 'Sep 05, 2023',
    client: 'Frontier Tech',
    type: 'Refund Issued',
    typeColor: 'bg-purple-100 text-purple-800',
    amount: '-$500.00',
    amountColor: 'text-red-600',
    reference: 'REF-001',
  },
]

export default function AccountPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClient, setSelectedClient] = useState<number | null>(null)

  const filteredLedger = clientLedger.filter(item =>
    item.client.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalCredit = clientLedger
    .filter(l => l.statusColor === 'bg-green-100 text-green-800')
    .reduce((sum, l) => sum + parseFloat(l.balance.replace('$', '').replace(',', '')), 0)

  const totalDebit = clientLedger
    .filter(l => l.statusColor === 'bg-red-100 text-red-800')
    .reduce((sum, l) => sum + Math.abs(parseFloat(l.balance.replace('$', '').replace(',', ''))), 0)

  const netBalance = totalCredit - totalDebit

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground mt-1">Track client payments, balances, and financial history.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Credit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${(totalCredit / 1000).toFixed(1)}k</div>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600">Money owed to you</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Debit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${(totalDebit / 1000).toFixed(1)}k</div>
            <p className="text-xs text-muted-foreground mt-2">Overdue payments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netBalance > 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${(netBalance / 1000).toFixed(1)}k
            </div>
            <p className="text-xs text-muted-foreground mt-2">Overall balance</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="ledger" className="w-full">
        <TabsList>
          <TabsTrigger value="ledger">Client Ledger</TabsTrigger>
          <TabsTrigger value="analytics">Financial Overview</TabsTrigger>
          <TabsTrigger value="history">Transaction History</TabsTrigger>
        </TabsList>

        {/* Client Ledger Tab */}
        <TabsContent value="ledger">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <CardTitle>Client Ledger</CardTitle>
                  <CardDescription>Payment status and balances per client</CardDescription>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search clients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredLedger.length > 0 ? (
                  filteredLedger.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedClient(selectedClient === item.id ? null : item.id)}
                      className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-semibold">{item.client}</p>
                          <p className="text-xs text-muted-foreground mt-1">Last transaction: {item.lastTransaction}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right hidden sm:block">
                            <p className={`font-semibold ${item.statusColor.includes('green') ? 'text-green-600' : item.statusColor.includes('red') ? 'text-red-600' : ''}`}>
                              {item.balance}
                            </p>
                            <Badge variant="secondary" className={item.statusColor}>
                              {item.paymentStatus}
                            </Badge>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>View Client Details</DropdownMenuItem>
                              <DropdownMenuItem>View Invoices</DropdownMenuItem>
                              <DropdownMenuItem>Record Payment</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>Send Payment Reminder</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>

                      {/* Expanded View */}
                      {selectedClient === item.id && (
                        <div className="mt-4 pt-4 border-t border-border space-y-3">
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Status</p>
                              <Badge className={item.statusColor}>{item.status}</Badge>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Balance</p>
                              <p className="font-semibold">{item.balance}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Payment Status</p>
                              <p className="font-semibold">{item.paymentStatus}</p>
                            </div>
                          </div>
                          <Button variant="outline" className="w-full" size="sm">Record Payment</Button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No clients found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Overview Tab */}
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Financial Overview</CardTitle>
              <CardDescription>Income, expenses, and profit trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={accountData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="income" fill="#10b981" />
                  <Bar dataKey="expenses" fill="#ef4444" />
                  <Bar dataKey="profit" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Transaction History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>All income and expense transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactionHistory.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{transaction.client}</p>
                        <Badge className={transaction.typeColor} variant="secondary">
                          {transaction.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{transaction.date}</span>
                        <span>•</span>
                        <span>{transaction.reference}</span>
                      </div>
                    </div>
                    <p className={`font-semibold ${transaction.amountColor}`}>
                      {transaction.amount}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
