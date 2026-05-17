'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Plus, Search, Filter, MoreVertical, TrendingUp, TrendingDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const expenseData = [
  { month: 'Jan', expenses: 1200, budget: 2000 },
  { month: 'Feb', expenses: 1800, budget: 2000 },
  { month: 'Mar', expenses: 1500, budget: 2000 },
  { month: 'Apr', expenses: 2200, budget: 2000 },
  { month: 'May', expenses: 1900, budget: 2000 },
  { month: 'Jun', expenses: 1250, budget: 2000 },
]

const expenseCategories = [
  { name: 'Software Subscriptions', amount: '$345.00', count: 5, color: 'bg-blue-100 text-blue-800' },
  { name: 'Hardware', amount: '$1,150.00', count: 3, color: 'bg-purple-100 text-purple-800' },
  { name: 'Travel', amount: '$550.00', count: 2, color: 'bg-orange-100 text-orange-800' },
  { name: 'Other', amount: '$155.00', count: 4, color: 'bg-gray-100 text-gray-800' },
]

const expenses = [
  {
    id: 1,
    name: 'Software Subscription',
    category: 'Software Subscriptions',
    amount: '$45.00',
    currency: 'USD',
    date: 'Sep 18, 2023',
    project: 'Acme Corp Redesign',
    status: 'Paid',
    statusColor: 'bg-green-100 text-green-800',
  },
  {
    id: 2,
    name: 'New Laptop (Hardware)',
    category: 'Hardware',
    amount: '$1,150.00',
    currency: 'USD',
    date: 'Sep 12, 2023',
    project: 'General',
    status: 'Pending',
    statusColor: 'bg-yellow-100 text-yellow-800',
  },
  {
    id: 3,
    name: 'Client Meeting (Travel)',
    category: 'Travel',
    amount: '$55.00',
    currency: 'USD',
    date: 'Sep 05, 2023',
    project: 'Quantum 3',
    status: 'Paid',
    statusColor: 'bg-green-100 text-green-800',
  },
  {
    id: 4,
    name: 'Design Tool Annual Plan',
    category: 'Software Subscriptions',
    amount: '$300.00',
    currency: 'USD',
    date: 'Aug 28, 2023',
    project: 'General',
    status: 'Paid',
    statusColor: 'bg-green-100 text-green-800',
  },
  {
    id: 5,
    name: 'Office Supplies',
    category: 'Other',
    amount: '$85.00',
    currency: 'USD',
    date: 'Aug 20, 2023',
    project: 'General',
    status: 'Paid',
    statusColor: 'bg-green-100 text-green-800',
  },
]

export default function ExpensesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.project.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterCategory === 'all' || expense.category === filterCategory
    return matchesSearch && matchesFilter
  })

  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount.slice(1)), 0)
  const monthlyBudget = 2000
  const remaining = monthlyBudget - (totalExpenses % 2000)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="text-muted-foreground mt-1">Track and manage your project and business expenses.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Expense</DialogTitle>
              <DialogDescription>Record a new business expense.</DialogDescription>
            </DialogHeader>
            <ExpenseForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalExpenses % 2000).toFixed(2)}</div>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              <span className="text-orange-600">+5%</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${monthlyBudget.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Your spending limit</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Remaining Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${remaining > 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${remaining.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Available to spend</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expense Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Expense Trend</CardTitle>
            <CardDescription>Monthly expenses vs budget</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={expenseData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="expenses" fill="#ef4444" />
                <Bar dataKey="budget" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Categories</CardTitle>
            <CardDescription>Spending by category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {expenseCategories.map((category, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{category.name}</span>
                  <span className="text-sm font-semibold">{category.amount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }} />
                  </div>
                  <span className="text-xs text-muted-foreground">{category.count}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Expenses Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle>All Expenses</CardTitle>
              <CardDescription>Track and categorize your expenses</CardDescription>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search expenses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterCategory('all')}>
                  All Categories
                </DropdownMenuItem>
                {expenseCategories.map((cat) => (
                  <DropdownMenuItem key={cat.name} onClick={() => setFilterCategory(cat.name)}>
                    {cat.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{expense.name}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-xs">{expense.category}</Badge>
                      <span>•</span>
                      <span>{expense.date}</span>
                      <span>•</span>
                      <span>{expense.project}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="font-semibold text-sm">{expense.amount}</p>
                      <Badge className={expense.statusColor} variant="secondary">
                        {expense.status}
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
                        <DropdownMenuItem>Edit Expense</DropdownMenuItem>
                        <DropdownMenuItem>Assign to Project</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Delete Expense</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No expenses found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ExpenseForm() {
  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Expense Name</label>
        <Input placeholder="e.g., Software Subscription" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>
          <Input placeholder="Select category..." />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Amount</label>
          <Input placeholder="$0.00" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <Input type="date" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Project (Optional)</label>
          <Input placeholder="Assign to project..." />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Notes</label>
        <Input placeholder="Additional details..." />
      </div>
      <div className="flex gap-2 pt-4">
        <Button className="flex-1">Add Expense</Button>
        <Button variant="outline" className="flex-1">Add Another</Button>
      </div>
    </div>
  )
}
