'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X, Plus, Trash2, CheckCircle } from 'lucide-react'
import { useUser } from '@/contexts/user-context'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface LineItem {
  id: string
  description: string
  qty: string
  rate: string
}

interface InvoiceData {
  clientName: string
  clientAddress: string
  invoiceNumber: string
  date: string
  currency: string
  taxRate: string
  lineItems: LineItem[]
}

interface InvoiceBuilderProps {
  isOpen: boolean
  onClose: () => void
  onSendToClient?: (invoice: any) => void
}

export function InvoiceBuilder({ isOpen, onClose, onSendToClient }: InvoiceBuilderProps) {
  const { user } = useUser()
  const [data, setData] = useState<InvoiceData>({
    clientName: '',
    clientAddress: '',
    invoiceNumber: `INV-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    currency: 'USD ($)',
    taxRate: '8.5',
    lineItems: [
      { id: '1', description: '', qty: '', rate: '' },
    ],
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const handleSendToClient = () => {
    if (!data.clientName || !data.clientAddress || data.lineItems.some(item => !item.description || !item.qty || !item.rate)) {
      alert('Please fill in all invoice details')
      return
    }

    const total = data.lineItems.reduce((sum, item) => sum + (Number(item.qty) * Number(item.rate)), 0)
    const tax = (total * Number(data.taxRate)) / 100
    const finalAmount = total + tax

    const invoice = {
      id: data.invoiceNumber,
      client: data.clientName,
      date: data.date,
      dueDate: data.date,
      amount: `$${finalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      status: 'Pending',
      statusColor: 'bg-yellow-100 text-yellow-800',
      paid: '$0.00',
      details: data,
    }

    if (onSendToClient) {
      onSendToClient(invoice)
    }

    setSuccessMessage(`Invoice ${data.invoiceNumber} sent to ${data.clientName}!`)
    setShowSuccess(true)

    setTimeout(() => {
      setShowSuccess(false)
      onClose()
      setData({
        clientName: '',
        clientAddress: '',
        invoiceNumber: `INV-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        currency: 'USD ($)',
        taxRate: '8.5',
        lineItems: [{ id: '1', description: '', qty: '', rate: '' }],
      })
    }, 2500)
  }

  const handleAddLineItem = () => {
    setData(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, { id: Date.now().toString(), description: '', qty: '', rate: '' }],
    }))
  }

  const handleRemoveLineItem = (id: string) => {
    setData(prev => ({
      ...prev,
      lineItems: prev.lineItems.filter(item => item.id !== id),
    }))
  }

  const handleLineItemChange = (index: number, field: keyof LineItem, value: string) => {
    setData(prev => ({
      ...prev,
      lineItems: prev.lineItems.map((item, i) => i === index ? { ...item, [field]: value } : item),
    }))
  }

  const handleInputChange = (field: keyof Omit<InvoiceData, 'lineItems'>, value: string) => {
    setData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const subtotal = data.lineItems.reduce((sum, item) => sum + (Number(item.qty || 0) * Number(item.rate || 0)), 0)
  const tax = (subtotal * Number(data.taxRate || 0)) / 100
  const total = subtotal + tax

  const modalVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  }

  const contentVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', damping: 25, stiffness: 200 },
    },
    exit: {
      scale: 0.95,
      opacity: 0,
      transition: { duration: 0.2 },
    },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-7xl h-[90vh] bg-background rounded-lg overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="border-b border-border px-6 py-4 flex justify-between items-center bg-card">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Create Invoice</h2>
                <p className="text-sm text-muted-foreground">Draft - Unsaved</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline">
                  <span>💾 Save Draft</span>
                </Button>
                <Button className="gap-2" onClick={handleSendToClient}>
                  <span>▶</span> Send to Client
                </Button>
                <button
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content - Split View */}
            <div className="flex-1 overflow-hidden flex">
              {/* Left Panel - Form */}
              <div className="w-1/2 border-r border-border overflow-y-auto bg-background">
                <div className="p-6 space-y-6">
                  {/* Client Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Client Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Client / Company Name
                          </label>
                          <Input
                            placeholder="Acme Corp"
                            value={data.clientName}
                            onChange={(e) => handleInputChange('clientName', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Client Address
                          </label>
                          <textarea
                            placeholder="123 Business Rd. Suite 400 Metropolis, NY 10001"
                            value={data.clientAddress}
                            onChange={(e) => handleInputChange('clientAddress', e.target.value)}
                            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            rows={4}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Invoice Settings */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Invoice Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                              Invoice Number
                            </label>
                            <Input
                              value={data.invoiceNumber}
                              onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                              Date of Issue
                            </label>
                            <Input
                              type="date"
                              value={data.date}
                              onChange={(e) => handleInputChange('date', e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                              Currency
                            </label>
                            <select
                              value={data.currency}
                              onChange={(e) => handleInputChange('currency', e.target.value)}
                              className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                              <option>USD ($)</option>
                              <option>EUR (€)</option>
                              <option>GBP (£)</option>
                              <option>JPY (¥)</option>
                              <option>CAD ($)</option>
                              <option>AUD ($)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                              Tax Rate (%)
                            </label>
                            <Input
                              type="number"
                              value={data.taxRate}
                              onChange={(e) => handleInputChange('taxRate', e.target.value)}
                              step="0.1"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Line Items */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Line Items</CardTitle>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleAddLineItem}
                          className="gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          Add Item
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <AnimatePresence>
                          {data.lineItems.map((item, index) => (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="grid grid-cols-12 gap-2 items-end"
                            >
                              <Input
                                placeholder="Description"
                                value={item.description}
                                onChange={(e) => handleLineItemChange(index, 'description', e.target.value)}
                                className="col-span-6"
                              />
                              <Input
                                type="number"
                                placeholder="Qty/Hrs"
                                value={item.qty}
                                onChange={(e) => handleLineItemChange(index, 'qty', e.target.value)}
                                className="col-span-2"
                              />
                              <Input
                                type="number"
                                placeholder="Rate"
                                value={item.rate}
                                onChange={(e) => handleLineItemChange(index, 'rate', e.target.value)}
                                className="col-span-2"
                              />
                              <button
                                onClick={() => handleRemoveLineItem(item.id)}
                                className="text-destructive hover:text-destructive/80 transition-colors h-10 w-10 flex items-center justify-center"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>

              {/* Right Panel - Preview */}
              <div className="w-1/2 overflow-y-auto bg-gray-50">
                <div className="p-12">
                  <div className="bg-white rounded-lg shadow-sm p-8">
                    <div className="text-right mb-8">
                      <h1 className="text-4xl font-bold text-gray-900 mb-4">INVOICE</h1>
                      <div className="text-right text-sm text-gray-700">
                        <p className="font-semibold">{user?.companyName || 'Your Company Name'}</p>
                        {user?.address && <p>{user.address}</p>}
                        {user?.city && <p>{user.city}</p>}
                        {user?.email && <p>{user.email}</p>}
                        {user?.phone && <p>{user.phone}</p>}
                      </div>
                    </div>

                    <div className="mb-8 border-b pb-8">
                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <p className="text-xs uppercase text-gray-500 font-semibold mb-2">BILL TO</p>
                          <p className="font-semibold text-gray-900 mb-2">{data.clientName || 'Client Name'}</p>
                          <p className="text-sm text-gray-600 whitespace-pre-wrap">{data.clientAddress || 'Client Address'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs uppercase text-gray-500 font-semibold mb-2">Invoice Details</p>
                          <p className="text-sm mb-1">
                            <span className="font-semibold"># {data.invoiceNumber}</span>
                          </p>
                          <p className="text-sm text-gray-600">Date: {data.date}</p>
                        </div>
                      </div>
                    </div>

                    {data.lineItems.some(item => item.description) && (
                      <>
                        <div className="mb-6">
                          <div className="grid grid-cols-3 gap-2 pb-3 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase">
                            <div>DESCRIPTION</div>
                            <div className="text-center">QTY/HRS</div>
                            <div className="text-right">AMOUNT</div>
                          </div>
                          <div className="pt-3 space-y-3">
                            {data.lineItems.map((item) => {
                              if (!item.description) return null
                              const amount = parseFloat(item.qty || '0') * parseFloat(item.rate || '0')
                              return (
                                <div key={item.id} className="grid grid-cols-3 gap-2 text-sm pb-2">
                                  <div className="text-gray-700">{item.description}</div>
                                  <div className="text-center text-gray-600">
                                    {item.qty && item.rate ? `${item.qty} @ $${parseFloat(item.rate).toFixed(2)}` : '-'}
                                  </div>
                                  <div className="text-right font-medium text-gray-900">
                                    ${isNaN(amount) ? '0.00' : amount.toFixed(2)}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        <div className="space-y-2 text-sm text-right">
                          <div className="flex justify-end gap-4">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="w-24 font-medium">${subtotal.toFixed(2)}</span>
                          </div>
                          {data.taxRate && (
                            <div className="flex justify-end gap-4">
                              <span className="text-gray-600">Tax ({data.taxRate}%):</span>
                              <span className="w-24 font-medium">${tax.toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-end gap-4 pt-2 border-t border-gray-200 font-semibold text-lg">
                            <span>Total:</span>
                            <span className="w-24">${total.toFixed(2)}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Success
            </DialogTitle>
          </DialogHeader>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-6 space-y-4"
          >
            <p className="text-lg font-semibold text-foreground">{successMessage}</p>
            <p className="text-sm text-muted-foreground">
              The invoice has been saved and marked as sent to the client.
            </p>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block p-4 bg-green-100 rounded-full">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </motion.div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </AnimatePresence>
  )
}
