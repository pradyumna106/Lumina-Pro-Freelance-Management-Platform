'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Plus, Search, Filter, MoreVertical, Download, Send, Eye } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { InvoiceBuilder } from '@/components/invoice-builder'

const initialInvoices = [
  {
    id: 'INV-2023-089',
    client: 'Acme Corp',
    date: 'Sep 15, 2023',
    dueDate: 'Oct 15, 2023',
    amount: '$4,500.00',
    status: 'Pending',
    statusColor: 'bg-yellow-100 text-yellow-800',
    paid: '$0.00',
  },
  {
    id: 'INV-2023-088',
    client: 'Nexus Industries',
    date: 'Sep 10, 2023',
    dueDate: 'Oct 10, 2023',
    amount: '$2,800.00',
    status: 'Overdue',
    statusColor: 'bg-red-100 text-red-800',
    paid: '$0.00',
  },
  {
    id: 'INV-2023-087',
    client: 'Pixel Labs',
    date: 'Sep 05, 2023',
    dueDate: 'Oct 05, 2023',
    amount: '$3,200.00',
    status: 'Paid',
    statusColor: 'bg-green-100 text-green-800',
    paid: '$3,200.00',
  },
  {
    id: 'INV-2023-086',
    client: 'Quantum 3',
    date: 'Aug 28, 2023',
    dueDate: 'Sep 28, 2023',
    amount: '$5,600.00',
    status: 'Partially Paid',
    statusColor: 'bg-blue-100 text-blue-800',
    paid: '$2,800.00',
  },
  {
    id: 'INV-2023-085',
    client: 'Frontier Tech',
    date: 'Aug 20, 2023',
    dueDate: 'Sep 20, 2023',
    amount: '$2,100.00',
    status: 'Pending',
    statusColor: 'bg-yellow-100 text-yellow-800',
    paid: '$0.00',
  },
]

export default function InvoicesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [isInvoiceBuilderOpen, setIsInvoiceBuilderOpen] = useState(false)
  const [invoices, setInvoices] = useState(initialInvoices)

  const handleNewInvoice = (newInvoice: any) => {
    setInvoices([newInvoice, ...invoices])
  }

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || invoice.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const totalAmount = invoices.reduce((sum, inv) => sum + parseFloat(inv.amount.slice(1)), 0)
  const paidAmount = invoices.reduce((sum, inv) => sum + parseFloat(inv.paid.slice(1)), 0)
  const unpaidAmount = totalAmount - paidAmount

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-1">Create, manage, and track your invoices.</p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            className="gap-2"
            onClick={() => setIsInvoiceBuilderOpen(true)}
          >
            <Plus className="w-4 h-4" />
            Create Invoice
          </Button>
        </motion.div>
      </motion.div>

      {/* Invoice Builder Modal */}
      <InvoiceBuilder
        isOpen={isInvoiceBuilderOpen}
        onClose={() => setIsInvoiceBuilderOpen(false)}
        onSendToClient={handleNewInvoice}
      />

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-3 gap-4"
      >
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Invoiced</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              <p className="text-xs text-muted-foreground mt-1">{invoices.length} invoices</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Amount Paid</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">${paidAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              <p className="text-xs text-muted-foreground mt-1">{Math.round((paidAmount / totalAmount) * 100)}% collected</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Amount Unpaid</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-orange-600">${unpaidAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              <p className="text-xs text-muted-foreground mt-1">Awaiting payment</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search by invoice ID or client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-input rounded-md bg-background text-foreground"
        >
          <option value="all">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Overdue">Overdue</option>
          <option value="Partially Paid">Partially Paid</option>
        </select>
      </motion.div>

      {/* Invoices Table */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
            <CardDescription>
              Showing {filteredInvoices.length} of {invoices.length} invoices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Invoice ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Client</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Paid</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Status</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice, index) => (
                    <motion.tr
                      key={invoice.id}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: 0.1 * index }}
                      className="border-b border-border hover:bg-secondary/30 transition-colors"
                    >
                      <td className="py-4 px-4 text-sm font-medium text-foreground">{invoice.id}</td>
                      <td className="py-4 px-4 text-sm text-foreground">{invoice.client}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{invoice.date}</td>
                      <td className="py-4 px-4 text-sm font-medium text-foreground">{invoice.amount}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{invoice.paid}</td>
                      <td className="py-4 px-4">
                        <Badge className={`${invoice.statusColor} text-xs`}>
                          {invoice.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="cursor-pointer">
                              <Eye className="w-4 h-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer">
                              <Download className="w-4 h-4 mr-2" />
                              Download PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer">
                              <Send className="w-4 h-4 mr-2" />
                              Send to Client
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="cursor-pointer text-destructive">
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
