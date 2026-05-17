import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { HelpCircle, Mail, MessageCircle, FileText } from 'lucide-react'

const faqs = [
  {
    question: 'How do I create an invoice?',
    answer: 'Navigate to the Invoices section and click "Create Invoice". Fill in your client details, add line items, and set payment terms. You can save as draft or send directly to your client.'
  },
  {
    question: 'Can I track expenses by project?',
    answer: 'Yes! When adding an expense, you can assign it to a specific project. This helps you track profitability per project and see exactly how much you\'re spending on each engagement.'
  },
  {
    question: 'How do I record client payments?',
    answer: 'In the Invoices section, find the invoice and click "Record Payment". You can record full or partial payments, and the client ledger will automatically update.'
  },
  {
    question: 'What currencies do you support?',
    answer: 'Lumina Pro supports all major currencies. Set your default currency in the Clients section under Financial Preferences.'
  },
  {
    question: 'Can I export my financial reports?',
    answer: 'Yes! On the Accounts page, click "Export Report" to download your financial summary as a PDF. Reports include income, expenses, and client balances.'
  },
  {
    question: 'How often is my data backed up?',
    answer: 'Your data is backed up automatically every 24 hours. All your invoices, projects, and financial data are securely stored.'
  },
]

const resources = [
  {
    title: 'Getting Started Guide',
    description: 'Learn the basics of setting up your Lumina Pro account and first invoice',
    icon: FileText
  },
  {
    title: 'Invoice Best Practices',
    description: 'Tips for creating invoices that get paid faster',
    icon: FileText
  },
  {
    title: 'Project Management Tips',
    description: 'Organize your projects and track progress effectively',
    icon: FileText
  },
]

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Help Center</h1>
        <p className="text-muted-foreground">Find answers to common questions and learn how to use Lumina Pro</p>
      </div>

      {/* Contact Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="text-center">
            <Mail className="w-8 h-8 mx-auto mb-2 text-primary" />
            <CardTitle className="text-base">Email Support</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground mb-4">Get help via email</p>
            <Button variant="outline" size="sm">support@luminapro.com</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <MessageCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
            <CardTitle className="text-base">Live Chat</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground mb-4">Chat with our team</p>
            <Button variant="outline" size="sm">Start Chat</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <HelpCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
            <CardTitle className="text-base">Documentation</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground mb-4">Read our docs</p>
            <Button variant="outline" size="sm">View Docs</Button>
          </CardContent>
        </Card>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <Card key={idx}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {resources.map((resource, idx) => {
            const Icon = resource.icon
            return (
              <Card key={idx} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Icon className="w-6 h-6 text-primary mb-2" />
                  <CardTitle className="text-base">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full">Read More</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
