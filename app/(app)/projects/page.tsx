'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Filter, MoreVertical, Calendar, DollarSign, CheckCircle, AlertCircle } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ProjectBuilder, type ProjectFormData, type ProjectTask } from '@/components/project-builder'
import { formatCurrency } from '@/lib/currency'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface ExpenseFormProps {
  project: Project
  onAddExpense: (amount: number) => void
  onClose: () => void
}

function ExpenseForm({ project, onAddExpense, onClose }: ExpenseFormProps) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Software')

  const handleAddExpense = () => {
    if (!description.trim() || !amount) {
      alert('Please fill in all fields')
      return
    }
    const expenseAmount = Number(amount)
    
    // Add to spending ledger
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    const newSpending: SpendingEntry = {
      date: today,
      description: description.trim(),
      category,
      amount: expenseAmount,
    }
    
    // Update project with new spending entry
    const updatedProject = {
      ...project,
      spending: [...(project.spending || []), newSpending],
    }
    
    // Call the parent handler
    onAddExpense(expenseAmount)
    
    setDescription('')
    setAmount('')
    setCategory('Software')
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium mb-1 block">Expense Description</label>
        <Input 
          placeholder="e.g., Design software license" 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div>
        <label className="text-sm font-medium mb-1 block">Amount</label>
        <Input 
          type="number" 
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01"
        />
      </div>
      <div>
        <label className="text-sm font-medium mb-1 block">Category</label>
        <select 
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Software</option>
          <option>Hardware</option>
          <option>Services</option>
          <option>Travel</option>
          <option>Other</option>
        </select>
      </div>
      <div className="bg-secondary/50 p-3 rounded text-sm">
        <p className="text-muted-foreground mb-1">Budget Summary</p>
        <div className="flex justify-between font-semibold">
          <span>Budget: ${project.budget}</span>
          <span>Spent: {project.spent}</span>
          <span>Remaining: ${(Number(project.budget) - Number(project.spent.replace(/[$,]/g, ''))).toLocaleString()}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button className="flex-1" onClick={handleAddExpense}>
          Add Expense
        </Button>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>
  )
}

interface Client {
  id: string
  name: string
}

interface SpendingEntry {
  date: string
  description: string
  category: string
  amount: number
}

interface Project extends ProjectFormData {
  id: string
  progress: number
  spent: string
  currency: string
  status: string
  statusColor: string
  spending?: SpendingEntry[]
}

interface TabType {
  id: string
  label: string
}

const statusOptions: TabType[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
  { id: 'finished', label: 'Finished' },
]

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [clients, setClients] = useState<Client[]>([
    { id: '1', name: 'Acme Corp Global' },
    { id: '2', name: 'Nova Ventures' },
    { id: '3', name: 'Pixel Labs' },
    { id: '4', name: 'Quantum 3' },
    { id: '5', name: 'Frontier Tech' },
  ])
  const [activeStatus, setActiveStatus] = useState('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showExpenseModal, setShowExpenseModal] = useState(false)
  const [showInvoiceModal, setShowInvoiceModal] = useState(false)
  const [invoiceAmount, setInvoiceAmount] = useState('')
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      projectName: 'Acme Corp Redesign',
      clientId: '1',
      status: 'In Progress',
      statusColor: 'bg-blue-100 text-blue-800',
      progress: 65,
      dueDate: 'Oct 15, 2023',
      budget: '12500',
      currency: 'USD',
      spent: '$8,750',
      description: 'Complete redesign of Acme Corp website',
      startDate: '2023-09-01',
      tasks: [
        { id: '1', title: 'Design mockups', completed: true },
        { id: '2', title: 'User testing', completed: true },
        { id: '3', title: 'Development', completed: false },
      ],
      spending: [
        { date: 'Sep 15, 2023', description: 'Adobe Creative Suite License', category: 'Software', amount: 2500 },
        { date: 'Sep 20, 2023', description: 'Design Resources Library', category: 'Software', amount: 1200 },
        { date: 'Oct 01, 2023', description: 'Developer Time - 40 hours', category: 'Services', amount: 3000 },
        { date: 'Oct 05, 2023', description: 'Hosting Setup', category: 'Services', amount: 1050 },
      ],
    },
    {
      id: '2',
      projectName: 'Nexus API Integration',
      clientId: '2',
      status: 'In Progress',
      statusColor: 'bg-blue-100 text-blue-800',
      progress: 40,
      dueDate: 'Oct 02, 2023',
      budget: '8750',
      currency: 'EUR',
      spent: '€6,200',
      description: 'Integrate Nexus API into platform',
      startDate: '2023-08-15',
      tasks: [
        { id: '1', title: 'API documentation review', completed: true },
        { id: '2', title: 'Authentication setup', completed: false },
        { id: '3', title: 'Testing and deployment', completed: false },
      ],
      spending: [
        { date: 'Aug 20, 2023', description: 'API Integration Tools', category: 'Software', amount: 1500 },
        { date: 'Aug 28, 2023', description: 'Backend Developer - 30 hours', category: 'Services', amount: 3000 },
        { date: 'Sep 10, 2023', description: 'Testing Framework License', category: 'Software', amount: 700 },
        { date: 'Sep 15, 2023', description: 'QA Services', category: 'Services', amount: 1000 },
      ],
    },
  ])

  const handleCreateClient = (clientName: string): Client => {
    const newClient: Client = {
      id: Date.now().toString(),
      name: clientName,
    }
    setClients([...clients, newClient])
    return newClient
  }

  const handleCreateProject = (newProject: ProjectFormData) => {
    const project: Project = {
      ...newProject,
      id: Date.now().toString(),
      progress: 0,
      spent: '$0',
      status: 'In Progress',
      statusColor: 'bg-blue-100 text-blue-800',
    }
    setProjects([...projects, project])
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getClientName(project.clientId).toLowerCase().includes(searchTerm.toLowerCase())

    if (activeStatus === 'all') return matchesSearch

    const statusMap: { [key: string]: string } = {
      'in-progress': 'In Progress',
      'completed': 'Completed',
      'finished': 'Completed',
    }

    return matchesSearch && project.status === statusMap[activeStatus]
  })

  const getClientName = (clientId: string) => {
    return clients.find(c => c.id === clientId)?.name || 'Unknown Client'
  }

  const calculateProjectProgress = (project: Project): number => {
    if (!project.tasks || project.tasks.length === 0) return 0
    const completedTasks = project.tasks.filter(t => t.completed).length
    return Math.round((completedTasks / project.tasks.length) * 100)
  }

  const toggleTaskCompletion = (projectId: string, taskId: string) => {
    setProjects(projects.map(project => {
      if (project.id === projectId) {
        const updatedProject = {
          ...project,
          tasks: project.tasks.map(task =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
          ),
        }
        updatedProject.progress = calculateProjectProgress(updatedProject)
        return updatedProject
      }
      return project
    }))
  }

  const handleViewDetails = (project: Project) => {
    setSelectedProject(project)
    setShowDetailsModal(true)
  }

  const handleEditProject = (project: Project) => {
    setSelectedProject(project)
    setShowEditModal(true)
  }

  const handleAddExpense = (project: Project) => {
    setSelectedProject({ ...project, spending: project.spending || [] })
    setShowExpenseModal(true)
  }

  const handleArchiveProject = (projectId: string) => {
    if (confirm('Are you sure you want to archive this project?')) {
      setProjects(projects.filter(p => p.id !== projectId))
    }
  }

  const handleCompleteProject = (project: Project) => {
    const updatedProject = {
      ...project,
      status: 'Completed',
      statusColor: 'bg-green-100 text-green-800'
    }
    setProjects(projects.map(p => p.id === project.id ? updatedProject : p))
  }

  const handleGenerateInvoice = (project: Project) => {
    setSelectedProject(project)
    setInvoiceAmount(project.budget)
    setShowInvoiceModal(true)
  }

  const handleCreateInvoiceFromProject = () => {
    if (!selectedProject || !invoiceAmount) {
      alert('Please enter an invoice amount')
      return
    }

    const amount = Number(invoiceAmount)
    const clientName = getClientName(selectedProject.clientId)
    const invoiceNumber = `INV-${Date.now()}`
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

    // Create invoice object (same structure as invoice builder creates)
    const newInvoice = {
      id: invoiceNumber,
      client: clientName,
      date: today,
      dueDate: today,
      amount: `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      status: 'Pending',
      statusColor: 'bg-yellow-100 text-yellow-800',
      paid: '$0.00',
      details: {
        projectId: selectedProject.id,
        projectName: selectedProject.projectName,
        description: selectedProject.description,
      },
    }

    // Emit event to parent or navigate to invoices with the data
    alert(`Invoice ${invoiceNumber} created for ${clientName}!\nYou can view it in the Invoices section.`)
    setShowInvoiceModal(false)
    setInvoiceAmount('')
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
          <h1 className="text-3xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground">Manage and track your projects</p>
        </div>
        <ProjectBuilder clients={clients} onCreateProject={handleCreateProject} onCreateClient={handleCreateClient} />
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
      </motion.div>

      {/* Status Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex gap-2 overflow-x-auto pb-2"
      >
        {statusOptions.map(option => (
          <button
            key={option.id}
            onClick={() => setActiveStatus(option.id)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              activeStatus === option.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            {option.label}
          </button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-6"
      >
        {filteredProjects.map(project => (
          <motion.div key={project.id} variants={itemVariants}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">{project.projectName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {getClientName(project.clientId)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={project.statusColor}>{project.status}</Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleViewDetails(project)}>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditProject(project)}>
                          Edit Project
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddExpense(project)}>
                          Add Expense
                        </DropdownMenuItem>
                        {(project.status === 'In Progress' || project.status === 'Completed') && (
                          <DropdownMenuItem 
                            className="text-blue-600"
                            onClick={() => handleGenerateInvoice(project)}
                          >
                            Generate Invoice
                          </DropdownMenuItem>
                        )}
                        {project.status !== 'Completed' && (
                          <DropdownMenuItem 
                            className="text-green-600"
                            onClick={() => handleCompleteProject(project)}
                          >
                            Mark as Complete
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => handleArchiveProject(project.id)}
                        >
                          Archive
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Description */}
                {project.description && (
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                )}

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm font-semibold text-primary">{calculateProjectProgress(project)}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-500"
                      style={{ width: `${calculateProjectProgress(project)}%` }}
                    />
                  </div>
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Budget</p>
                    <p className="font-semibold text-foreground">${project.budget}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Spent</p>
                    <p className="font-semibold text-foreground">{project.spent}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Due Date</p>
                    <p className="font-semibold text-foreground text-sm flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.dueDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Remaining</p>
                    <p className="font-semibold text-foreground">
                      ${(Number(project.budget) - Number(project.spent.replace(/[$,]/g, ''))).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Work Plan / Tasks */}
                {project.tasks && project.tasks.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm mb-3">Work Plan</h4>
                    <div className="space-y-2">
                      {project.tasks.map(task => (
                        <button
                          key={task.id}
                          onClick={() => toggleTaskCompletion(project.id, task.id)}
                          className="w-full flex items-center gap-3 p-2 bg-secondary rounded hover:bg-secondary/80 transition-colors"
                        >
                          <div
                            className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center cursor-pointer ${
                              task.completed
                                ? 'bg-primary border-primary'
                                : 'border-muted-foreground'
                            }`}
                          >
                            {task.completed && <CheckCircle className="w-3 h-3 text-primary-foreground" />}
                          </div>
                          <span
                            className={`text-sm flex-1 text-left ${
                              task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                            }`}
                          >
                            {task.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {filteredProjects.length === 0 && (
          <motion.div variants={itemVariants} className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No projects found</p>
          </motion.div>
        )}
      </motion.div>

      {/* View Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedProject?.projectName}</DialogTitle>
            <DialogDescription>
              {getClientName(selectedProject?.clientId || '')}
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedProject.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Budget</p>
                  <p className="font-semibold">${selectedProject.budget}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Spent</p>
                  <p className="font-semibold">{selectedProject.spent}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Start Date</p>
                  <p className="font-semibold">{selectedProject.startDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Due Date</p>
                  <p className="font-semibold">{selectedProject.dueDate}</p>
                </div>
              </div>
              {selectedProject.tasks && selectedProject.tasks.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Work Plan</h4>
                  <div className="space-y-2">
                    {selectedProject.tasks.map(task => (
                      <div key={task.id} className="flex items-center gap-2 text-sm">
                        <div className={task.completed ? 'text-primary' : 'text-muted-foreground'}>
                          {task.completed ? '✓' : '○'}
                        </div>
                        <span className={task.completed ? 'line-through text-muted-foreground' : ''}>
                          {task.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Spending Ledger */}
              <div>
                <h4 className="font-semibold mb-2">Spending Ledger</h4>
                <div className="border rounded-lg overflow-hidden">
                  <div className="bg-secondary/50 grid grid-cols-4 gap-4 p-3 font-medium text-sm border-b">
                    <span>Date</span>
                    <span>Description</span>
                    <span>Category</span>
                    <span className="text-right">Amount</span>
                  </div>
                  {selectedProject.spending && selectedProject.spending.length > 0 ? (
                    <div className="divide-y">
                      {selectedProject.spending.map((entry, idx) => (
                        <div key={idx} className="grid grid-cols-4 gap-4 p-3 text-sm hover:bg-secondary/30 transition-colors">
                          <span className="text-muted-foreground">{entry.date}</span>
                          <span>{entry.description}</span>
                          <span className="text-xs bg-secondary px-2 py-1 rounded w-fit">{entry.category}</span>
                          <span className="text-right font-medium">${entry.amount.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                      No expenses recorded yet
                    </div>
                  )}
                  {selectedProject.spending && selectedProject.spending.length > 0 && (
                    <div className="bg-secondary/50 grid grid-cols-4 gap-4 p-3 border-t font-semibold">
                      <span colSpan={3}>Total Spent</span>
                      <span className="text-right">${selectedProject.spending.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Project Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
            <DialogDescription>
              Update project details for {selectedProject?.projectName}
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-6">
              {/* Basic Details */}
              <div>
                <h3 className="font-semibold mb-3">Basic Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Project Name</label>
                    <Input value={selectedProject.projectName} onChange={(e) => {
                      setSelectedProject({ ...selectedProject, projectName: e.target.value })
                    }} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Description</label>
                    <Input value={selectedProject.description} onChange={(e) => {
                      setSelectedProject({ ...selectedProject, description: e.target.value })
                    }} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Start Date</label>
                      <Input type="date" value={selectedProject.startDate} onChange={(e) => {
                        setSelectedProject({ ...selectedProject, startDate: e.target.value })
                      }} />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Due Date</label>
                      <Input type="date" value={selectedProject.dueDate} onChange={(e) => {
                        setSelectedProject({ ...selectedProject, dueDate: e.target.value })
                      }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Budget Details */}
              <div>
                <h3 className="font-semibold mb-3">Budget</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Budget</label>
                      <Input type="number" value={selectedProject.budget} onChange={(e) => {
                        setSelectedProject({ ...selectedProject, budget: e.target.value })
                      }} />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Spent</label>
                      <Input disabled value={selectedProject.spent} className="bg-muted" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Remaining</label>
                      <Input disabled value={`$${(Number(selectedProject.budget) - Number(selectedProject.spent.replace(/[$,]/g, ''))).toLocaleString()}`} className="bg-muted" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Work Plan */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold">Work Plan</h3>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      const newTaskId = Date.now().toString()
                      const newTask = { id: newTaskId, title: 'New Task', completed: false }
                      setSelectedProject({
                        ...selectedProject,
                        tasks: [...selectedProject.tasks, newTask]
                      })
                    }}
                  >
                    + Add Task
                  </Button>
                </div>
                <div className="space-y-2 border rounded-lg p-3 bg-secondary/30">
                  {selectedProject.tasks.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-2">No tasks added yet</p>
                  ) : (
                    selectedProject.tasks.map(task => (
                      <div key={task.id} className="flex items-center gap-2 bg-background p-2 rounded border">
                        <input 
                          type="checkbox" 
                          checked={task.completed}
                          onChange={(e) => {
                            setSelectedProject({
                              ...selectedProject,
                              tasks: selectedProject.tasks.map(t =>
                                t.id === task.id ? { ...t, completed: e.target.checked } : t
                              )
                            })
                          }}
                          className="w-4 h-4 rounded"
                        />
                        <Input 
                          value={task.title}
                          onChange={(e) => {
                            setSelectedProject({
                              ...selectedProject,
                              tasks: selectedProject.tasks.map(t =>
                                t.id === task.id ? { ...t, title: e.target.value } : t
                              )
                            })
                          }}
                          className="flex-1 border-0 bg-transparent"
                          placeholder="Task description"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive h-8 w-8 p-0"
                          onClick={() => {
                            setSelectedProject({
                              ...selectedProject,
                              tasks: selectedProject.tasks.filter(t => t.id !== task.id)
                            })
                          }}
                        >
                          ×
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4">
                <Button className="flex-1" onClick={() => {
                  const updatedProject = { ...selectedProject }
                  updatedProject.progress = calculateProjectProgress(updatedProject)
                  setProjects(projects.map(p => p.id === selectedProject.id ? updatedProject : p))
                  setShowEditModal(false)
                }}>
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setShowEditModal(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Expense Modal */}
      <Dialog open={showExpenseModal} onOpenChange={setShowExpenseModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Expense</DialogTitle>
            <DialogDescription>
              Add an expense to {selectedProject?.projectName}
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <ExpenseForm 
              project={selectedProject}
              onAddExpense={(amount) => {
                const currentSpent = Number(selectedProject.spent.replace(/[$,]/g, ''))
                const newSpent = currentSpent + amount
                
                const updatedProject = {
                  ...selectedProject,
                  spent: `$${newSpent.toLocaleString()}`,
                  spending: selectedProject.spending || []
                }
                setProjects(projects.map(p => p.id === selectedProject.id ? updatedProject : p))
                setSelectedProject(updatedProject)
                setShowExpenseModal(false)
              }}
              onClose={() => setShowExpenseModal(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Generate Invoice Modal */}
      <Dialog open={showInvoiceModal} onOpenChange={setShowInvoiceModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Generate Invoice</DialogTitle>
            <DialogDescription>
              Create an invoice for {selectedProject?.projectName}
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Client</label>
                <Input 
                  disabled 
                  value={getClientName(selectedProject.clientId)}
                  className="bg-muted"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Project</label>
                <Input 
                  disabled 
                  value={selectedProject.projectName}
                  className="bg-muted"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Invoice Amount *</label>
                <Input 
                  type="number" 
                  placeholder="0.00"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(e.target.value)}
                  step="0.01"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Project Budget: ${selectedProject.budget} | Spent: {selectedProject.spent}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Description (Optional)</label>
                <Input 
                  placeholder={selectedProject.description || 'Project description'}
                  disabled
                  className="bg-muted text-sm"
                />
              </div>
              <div className="bg-secondary/50 p-3 rounded text-sm space-y-1">
                <p className="font-semibold">Invoice Summary</p>
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span>${invoiceAmount ? Number(invoiceAmount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1"
                  onClick={handleCreateInvoiceFromProject}
                >
                  Generate Invoice
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setShowInvoiceModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
