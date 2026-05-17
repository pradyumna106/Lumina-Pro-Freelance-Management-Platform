'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Plus, Search, Filter, MoreVertical, Mail, ChevronDown } from 'lucide-react'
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
} from '@/components/ui/dialog'

interface ProjectPayment {
  projectId: string
  projectName: string
  amount: string
  status: 'completed' | 'pending' | 'not-completed'
  invoiceId?: string
  paid?: string
  paymentDate?: string
}

interface Client {
  id: string
  name: string
  contact: string
  email: string
  status: string
  statusColor: string
  totalBilled: string
  avatar: string
  projects: ProjectPayment[]
}

const initialClients: Client[] = [
  {
    id: '1',
    name: 'Acme Corp Global',
    contact: 'Sarah Jenkins',
    email: 'sarah@acme.co',
    status: 'Active Retainer',
    statusColor: 'bg-green-100 text-green-800',
    totalBilled: '$45,200.00',
    avatar: 'AC',
    projects: [
      { projectId: '1', projectName: 'Acme Corp Redesign', amount: '$12,500', status: 'completed', invoiceId: 'INV-2023-089', paid: '$12,500', paymentDate: 'Oct 20, 2023' },
      { projectId: '2', projectName: 'Website Optimization', amount: '$5,200', status: 'pending', invoiceId: 'INV-2023-090', paid: '$0', paymentDate: '' },
    ],
  },
  {
    id: '2',
    name: 'Nova Ventures',
    contact: 'Marcus Chen',
    email: 'm.chen@nova.vc',
    status: 'Active Project',
    statusColor: 'bg-blue-100 text-blue-800',
    totalBilled: '$18,750.00',
    avatar: 'NV',
    projects: [
      { projectId: '3', projectName: 'Nexus API Integration', amount: '$18,750', status: 'not-completed', invoiceId: 'INV-2023-091', paid: '$0', paymentDate: '' },
    ],
  },
  {
    id: '3',
    name: 'Pixel Labs',
    contact: 'Elena Rodriguez',
    email: 'elena@pixel.io',
    status: 'Completed',
    statusColor: 'bg-gray-100 text-gray-800',
    totalBilled: '$9,400.00',
    avatar: 'PL',
    projects: [
      { projectId: '4', projectName: 'Stellar Brand Deck', amount: '$9,400', status: 'completed' },
    ],
  },
  {
    id: '4',
    name: 'Quantum 3',
    contact: 'David Kim',
    email: 'dkim@q3.net',
    status: 'Payment Overdue',
    statusColor: 'bg-red-100 text-red-800',
    totalBilled: '$32,000.00',
    avatar: 'Q3',
    projects: [
      { projectId: '5', projectName: 'Mobile App Development', amount: '$18,500', status: 'pending' },
      { projectId: '6', projectName: 'Backend Services', amount: '$13,500', status: 'not-completed' },
    ],
  },
  {
    id: '5',
    name: 'Frontier Tech',
    contact: 'Amanda Lewis',
    email: 'alewis@frontier.com',
    status: 'Active Project',
    statusColor: 'bg-blue-100 text-blue-800',
    totalBilled: '$12,500.00',
    avatar: 'FT',
    projects: [
      { projectId: '7', projectName: 'E-commerce Platform', amount: '$12,500', status: 'completed' },
    ],
  },
]

const financialPrefs = {
  currency: 'USD ($)',
  paymentTerms: 'Net 30 Days',
  taxRate: '0.00% (Exempt)',
}

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedClientId, setExpandedClientId] = useState<string | null>(null)
  const [clients, setClients] = useState(initialClients)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<{ clientId: string; projectId: string } | null>(null)
  const [paymentAmount, setPaymentAmount] = useState('')
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0])

  const handleAddPayment = (clientId: string, projectId: string) => {
    setSelectedPayment({ clientId, projectId })
    setPaymentAmount('')
    setPaymentDate(new Date().toISOString().split('T')[0])
    setShowPaymentModal(true)
  }

  const handleSavePayment = () => {
    if (!selectedPayment || !paymentAmount || !paymentDate) {
      alert('Please fill in all fields')
      return
    }

    const updatedClients = clients.map(client => {
      if (client.id === selectedPayment.clientId) {
        return {
          ...client,
          projects: client.projects.map(proj => {
            if (proj.projectId === selectedPayment.projectId) {
              return {
                ...proj,
                paid: `$${Number(paymentAmount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                paymentDate: new Date(paymentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                status: 'completed' as const,
              }
            }
            return proj
          }),
        }
      }
      return client
    })

    setClients(updatedClients)
    setShowPaymentModal(false)
    alert('Payment recorded successfully!')
  }

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getPaymentStatusBadge = (status: 'completed' | 'pending' | 'not-completed') => {
    switch (status) {
      case 'completed':
        return { label: 'Paid', color: 'bg-green-100 text-green-800' }
      case 'pending':
        return { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' }
      case 'not-completed':
        return { label: 'Not Completed', color: 'bg-red-100 text-red-800' }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Clients</h1>
          <p className="text-muted-foreground">Manage your active roster and financial health</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Client
        </Button>
      </motion.div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search clients, contacts, emails..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
      </motion.div>

      {/* Financial Preferences Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Financial Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Default Currency</p>
                <p className="text-lg font-semibold text-foreground">{financialPrefs.currency}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Standard Payment Terms</p>
                <p className="text-lg font-semibold text-foreground">{financialPrefs.paymentTerms}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Default Tax Rate</p>
                <p className="text-lg font-semibold text-foreground">{financialPrefs.taxRate}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Clients List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {filteredClients.map(client => (
          <motion.div key={client.id} variants={itemVariants}>
            <Card className="hover:shadow-lg transition-shadow">
              <div
                className="p-6 cursor-pointer"
                onClick={() => setExpandedClientId(expandedClientId === client.id ? null : client.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-primary">{client.avatar}</span>
                    </div>

                    {/* Client Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground text-lg">{client.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {client.contact} • {client.email}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <Badge className={client.statusColor}>{client.status}</Badge>

                    {/* Total Billed */}
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Total Billed</p>
                      <p className="text-lg font-bold text-foreground">{client.totalBilled}</p>
                    </div>
                  </div>

                  {/* Expand Button */}
                  <motion.button
                    animate={{ rotate: expandedClientId === client.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-4"
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  </motion.button>

                  {/* Action Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm" className="ml-2">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                      <DropdownMenuItem>Edit Client</DropdownMenuItem>
                      <DropdownMenuItem>Send Invoice</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">Archive</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Expanded Projects Section */}
              <motion.div
                initial={false}
                animate={{
                  height: expandedClientId === client.id ? 'auto' : 0,
                  opacity: expandedClientId === client.id ? 1 : 0,
                  overflow: 'hidden',
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-6 pb-6 border-t border-border pt-6">
                  <h4 className="font-semibold text-foreground mb-4">Projects & Invoices</h4>
                  <div className="space-y-3">
                    {client.projects.map(project => {
                      const statusBadge = getPaymentStatusBadge(project.status)
                      return (
                        <motion.div
                          key={project.projectId}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="border border-border rounded-lg overflow-hidden"
                        >
                          <div className="p-4 bg-secondary/50 space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <p className="font-medium text-foreground">{project.projectName}</p>
                                <p className="text-sm text-muted-foreground">Invoice: {project.invoiceId}</p>
                              </div>
                              <Badge className={statusBadge.color}>{statusBadge.label}</Badge>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground mb-1">Amount</p>
                                <p className="font-semibold">{project.amount}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground mb-1">Paid</p>
                                <p className="font-semibold text-green-600">{project.paid || '$0.00'}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground mb-1">Payment Date</p>
                                <p className="font-semibold">{project.paymentDate || 'Pending'}</p>
                              </div>
                            </div>

                            {project.status !== 'completed' && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleAddPayment(client.id, project.projectId)}
                                className="w-full"
                              >
                                Record Payment
                              </Button>
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            </Card>
          </motion.div>
        ))}

        {filteredClients.length === 0 && (
          <motion.div variants={itemVariants} className="text-center py-12">
            <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No clients found</p>
          </motion.div>
        )}
      </motion.div>

      {/* Payment Recording Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
            <DialogDescription>
              Add payment details for the invoice
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Invoice ID</label>
              <Input 
                disabled 
                value={selectedPayment ? clients.find(c => c.id === selectedPayment.clientId)?.projects.find(p => p.projectId === selectedPayment.projectId)?.invoiceId : ''}
                className="bg-muted"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Payment Amount *</label>
              <Input 
                type="number" 
                placeholder="0.00"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                step="0.01"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Payment Date *</label>
              <Input 
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button 
                className="flex-1"
                onClick={handleSavePayment}
              >
                Save Payment
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowPaymentModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
