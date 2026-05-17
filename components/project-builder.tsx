'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, X, Trash2, Check } from 'lucide-react'
import { CURRENCIES } from '@/lib/currency'

export interface ProjectTask {
  id: string
  title: string
  completed: boolean
}

export interface ProjectFormData {
  projectName: string
  clientId: string
  budget: string
  currency: string
  startDate: string
  dueDate: string
  description: string
  tasks: ProjectTask[]
}

interface Client {
  id: string
  name: string
}

interface ProjectBuilderProps {
  clients: Client[]
  onCreateProject: (project: ProjectFormData) => void
  onCreateClient: (clientName: string) => Client
}

export function ProjectBuilder({ clients, onCreateProject, onCreateClient }: ProjectBuilderProps) {
  const [open, setOpen] = useState(false)
  const [showNewClientInput, setShowNewClientInput] = useState(false)
  const [newClientName, setNewClientName] = useState('')
  const [formData, setFormData] = useState<ProjectFormData>({
    projectName: '',
    clientId: '',
    budget: '',
    currency: 'USD',
    startDate: '',
    dueDate: '',
    description: '',
    tasks: [],
  })
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const handleInputChange = (field: keyof ProjectFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask: ProjectTask = {
        id: Date.now().toString(),
        title: newTaskTitle,
        completed: false,
      }
      setFormData(prev => ({
        ...prev,
        tasks: [...prev.tasks, newTask],
      }))
      setNewTaskTitle('')
    }
  }

  const toggleTask = (taskId: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      ),
    }))
  }

  const removeTask = (taskId: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task.id !== taskId),
    }))
  }

  const handleCreateClient = () => {
    if (newClientName.trim()) {
      const newClient = onCreateClient(newClientName)
      setFormData(prev => ({
        ...prev,
        clientId: newClient.id,
      }))
      setNewClientName('')
      setShowNewClientInput(false)
    }
  }

  const handleSubmit = () => {
    if (!formData.projectName || !formData.clientId) {
      alert('Please select or create a client and enter a project name')
      return
    }
    onCreateProject(formData)
    setFormData({
      projectName: '',
      clientId: '',
      budget: '',
      startDate: '',
      dueDate: '',
      description: '',
      tasks: [],
    })
    setShowNewClientInput(false)
    setNewClientName('')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            Set up your project with details, timeline, and tasks
          </DialogDescription>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Project & Company Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Project Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-2">Project Name *</label>
                <Input
                  placeholder="e.g., Website Redesign"
                  value={formData.projectName}
                  onChange={(e) => handleInputChange('projectName', e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">Client/Company *</label>
                {!showNewClientInput ? (
                  <div className="flex gap-2">
                    <Select value={formData.clientId} onValueChange={(value) => handleInputChange('clientId', value)}>
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Select or create a client" />
                      </SelectTrigger>
                      <SelectContent>
                        {clients.map(client => (
                          <SelectItem key={client.id} value={client.id}>
                            {client.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      variant="outline"
                      onClick={() => setShowNewClientInput(true)}
                      className="px-3"
                    >
                      New
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., Acme Corp Global"
                      value={newClientName}
                      onChange={(e) => setNewClientName(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleCreateClient()}
                    />
                    <Button onClick={handleCreateClient} className="px-4">
                      Create
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setShowNewClientInput(false)
                        setNewClientName('')
                      }}
                      className="px-3"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">Budget & Currency</label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., 5000"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    type="number"
                    className="flex-1"
                  />
                  <Select value={formData.currency} onValueChange={(value) => handleInputChange('currency', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map(currency => (
                        <SelectItem key={currency.code} value={currency.code}>
                          {currency.code} {currency.symbol}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">Description</label>
                <textarea
                  placeholder="Project description..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full h-20 px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Timeline</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-2">Start Date</label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Due Date</label>
                <Input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleInputChange('dueDate', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Work Plan / To-Do Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Work Plan & Tasks</CardTitle>
              <CardDescription>Break down the project into tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Add a task (e.g., Design mockups, API integration)"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                />
                <Button onClick={addTask} variant="outline" size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {/* Task List */}
              <AnimatePresence>
                {formData.tasks.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2 max-h-64 overflow-y-auto"
                  >
                    {formData.tasks.map((task, index) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex items-center gap-3 p-3 bg-secondary rounded-lg group"
                      >
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            task.completed
                              ? 'bg-primary border-primary'
                              : 'border-muted-foreground hover:border-primary'
                          }`}
                        >
                          {task.completed && <Check className="w-3 h-3 text-primary-foreground" />}
                        </button>
                        <span
                          className={`flex-1 ${
                            task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                          }`}
                        >
                          {task.title}
                        </span>
                        <button
                          onClick={() => removeTask(task.id)}
                          className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {formData.tasks.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">No tasks added yet</p>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              Create Project
            </Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}
