"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  Mail,
  Heart,
  Star,
  Bold,
  Italic,
  Underline,
  AlertCircle,
  Terminal,
  User,
  CreditCard,
  Settings,
  LogOut,
  Bell,
  Trash2,
  Copy,
  Share,
  Plus,
  Calendar,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Toggle } from "@/components/ui/toggle"
import { Separator } from "@/components/ui/separator"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"

const sections = [
  { id: "buttons", label: "Buttons" },
  { id: "badges", label: "Badges" },
  { id: "cards", label: "Cards" },
  { id: "inputs-forms", label: "Inputs & Forms" },
  { id: "accordion", label: "Accordion" },
  { id: "tabs", label: "Tabs" },
  { id: "dialog", label: "Dialog" },
  { id: "alert-dialog", label: "Alert Dialog" },
  { id: "alert", label: "Alert" },
  { id: "dropdown-menu", label: "Dropdown Menu" },
  { id: "avatar", label: "Avatar" },
  { id: "tooltip", label: "Tooltip" },
  { id: "progress", label: "Progress" },
  { id: "toggle", label: "Toggle" },
  { id: "separator", label: "Separator" },
  { id: "popover", label: "Popover" },
  { id: "toast", label: "Toast / Sonner" },
]

function SectionCard({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold tracking-tight">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </section>
  )
}

export default function PlaygroundPage() {
  const [dark, setDark] = useState(false)
  const [activeSection, setActiveSection] = useState("buttons")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [progressValue, setProgressValue] = useState(0)
  const [sliderValue, setSliderValue] = useState([40])
  const mainRef = useRef<HTMLElement>(null)

  // Dark mode toggle
  useEffect(() => {
    const html = document.documentElement
    if (dark) {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }
  }, [dark])

  // Intersection observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          const top = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          )
          setActiveSection(top.target.id)
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Animated progress bar
  useEffect(() => {
    const timer = setInterval(() => {
      setProgressValue((prev) => (prev >= 100 ? 0 : prev + 2))
    }, 120)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileNavOpen(false)
  }, [])

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Toaster />

      {/* ── Header ── */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>

            <div className="flex items-baseline gap-2.5">
              <h1 className="text-base font-semibold tracking-tight">
                shadcn/ui{" "}
                <span className="text-muted-foreground font-normal">
                  Playground
                </span>
              </h1>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                v4
              </Badge>
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* ── Sidebar (desktop) ── */}
        <aside className="hidden lg:block w-56 shrink-0">
          <nav className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-6 pl-6 pr-2">
            <ul className="space-y-0.5">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className={`group flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                      activeSection === id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <ChevronRight
                      className={`size-3 transition-transform ${
                        activeSection === id
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-50"
                      }`}
                    />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* ── Mobile sidebar overlay ── */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileNavOpen(false)}
            />
            <nav className="absolute left-0 top-14 bottom-0 w-64 overflow-y-auto bg-background border-r p-4">
              <ul className="space-y-0.5">
                {sections.map(({ id, label }) => (
                  <li key={id}>
                    <button
                      onClick={() => scrollTo(id)}
                      className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                        activeSection === id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}

        {/* ── Main content ── */}
        <main ref={mainRef} className="flex-1 min-w-0 px-4 sm:px-6 py-8 space-y-8">
          {/* Buttons */}
          <SectionCard
            id="buttons"
            title="Buttons"
            description="Primary actions, secondary options, and destructive operations."
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
                  Variants
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="default">Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
                  Sizes
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="xs">Extra small</Button>
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">
                    <Star />
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
                  With Icons
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button>
                    <Mail data-icon="inline-start" /> Send Email
                  </Button>
                  <Button variant="outline">
                    <Heart data-icon="inline-start" /> Favorite
                  </Button>
                  <Button variant="secondary">
                    <Plus data-icon="inline-start" /> Create New
                  </Button>
                  <Button variant="destructive">
                    <Trash2 data-icon="inline-start" /> Delete
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
                  States
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button disabled>Disabled</Button>
                  <Button variant="outline" disabled>
                    Disabled Outline
                  </Button>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Badges */}
          <SectionCard
            id="badges"
            title="Badges"
            description="Small status indicators and labels for categorization."
          >
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </SectionCard>

          {/* Cards */}
          <SectionCard
            id="cards"
            title="Cards"
            description="Contained surfaces for grouping related content and actions."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Project Alpha</CardTitle>
                  <CardDescription>
                    A next-generation design system built for scale.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Track progress, manage tasks, and collaborate with your team
                    in one unified workspace. Built with accessibility and
                    performance in mind.
                  </p>
                </CardContent>
                <CardFooter>
                  <div className="flex w-full items-center justify-between">
                    <Badge variant="secondary">Active</Badge>
                    <Button variant="ghost" size="sm">
                      View details
                      <ChevronRight data-icon="inline-end" />
                    </Button>
                  </div>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Real-time metrics and reporting tools.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Monthly visits</span>
                      <span className="font-medium tabular-nums">24,389</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Conversion rate</span>
                      <span className="font-medium tabular-nums">3.2%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Bounce rate</span>
                      <span className="font-medium tabular-nums">42.1%</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm" className="w-full">
                    View Report
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </SectionCard>

          {/* Inputs & Forms */}
          <SectionCard
            id="inputs-forms"
            title="Inputs & Forms"
            description="Form controls for collecting user input."
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Jane Doe" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    rows={3}
                  />
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label>Framework</Label>
                  <Select defaultValue="next">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a framework" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="next">Next.js</SelectItem>
                      <SelectItem value="remix">Remix</SelectItem>
                      <SelectItem value="astro">Astro</SelectItem>
                      <SelectItem value="nuxt">Nuxt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>
                    Volume — {sliderValue[0]}%
                  </Label>
                  <Slider
                    value={sliderValue}
                    onValueChange={(v) => setSliderValue(Array.isArray(v) ? [...v] : [v])}
                    min={0}
                    max={100}
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox id="terms" defaultChecked />
                  <Label htmlFor="terms" className="text-sm">
                    Accept terms and conditions
                  </Label>
                </div>

                <div className="flex items-center gap-3">
                  <Switch id="notifications" defaultChecked />
                  <Label htmlFor="notifications" className="text-sm">
                    Enable notifications
                  </Label>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Accordion */}
          <SectionCard
            id="accordion"
            title="Accordion"
            description="Collapsible content panels for organizing information."
          >
            <Accordion className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  What is shadcn/ui?
                </AccordionTrigger>
                <AccordionContent>
                  shadcn/ui is a collection of reusable components built with
                  Radix UI and Tailwind CSS. It&apos;s not a component library —
                  you copy and paste the code into your project and customize it
                  to your needs.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  How do I install components?
                </AccordionTrigger>
                <AccordionContent>
                  Use the CLI to add components to your project. Run{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">
                    npx shadcn@latest add button
                  </code>{" "}
                  to add a specific component. Each component is fully
                  customizable once added.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  Can I use this with other frameworks?
                </AccordionTrigger>
                <AccordionContent>
                  While primarily designed for React and Next.js, the styling
                  patterns can be adapted for other frameworks. The Tailwind CSS
                  classes are framework-agnostic, so the visual design transfers
                  easily.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </SectionCard>

          {/* Tabs */}
          <SectionCard
            id="tabs"
            title="Tabs"
            description="Organize content into switchable panels."
          >
            <div className="space-y-4">
              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="pt-3">
                  <p className="text-muted-foreground">
                    Welcome to your dashboard. Here you&apos;ll find a summary of
                    your project&apos;s key metrics, recent activity, and quick
                    actions to manage your workspace.
                  </p>
                </TabsContent>
                <TabsContent value="analytics" className="pt-3">
                  <p className="text-muted-foreground">
                    Deep-dive into your data with interactive charts and
                    customizable reports. Track user engagement, conversion
                    funnels, and performance over time.
                  </p>
                </TabsContent>
                <TabsContent value="settings" className="pt-3">
                  <p className="text-muted-foreground">
                    Configure your workspace preferences, manage team members,
                    and control notification settings from this panel.
                  </p>
                </TabsContent>
              </Tabs>
            </div>
          </SectionCard>

          {/* Dialog */}
          <SectionCard
            id="dialog"
            title="Dialog"
            description="Modal dialogs for focused user interactions."
          >
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Open Dialog
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile information. Click save when
                    you&apos;re done.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="dialog-name">Name</Label>
                    <Input id="dialog-name" defaultValue="Jane Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="dialog-username">Username</Label>
                    <Input id="dialog-username" defaultValue="@janedoe" />
                  </div>
                </div>
                <DialogFooter showCloseButton>
                  <Button>Save changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </SectionCard>

          {/* Alert Dialog */}
          <SectionCard
            id="alert-dialog"
            title="Alert Dialog"
            description="Confirmation dialogs requiring explicit user action."
          >
            <AlertDialog>
              <AlertDialogTrigger
                render={<Button variant="destructive" />}
              >
                <Trash2 data-icon="inline-start" /> Delete Account
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete
                    your account and remove all of your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction variant="destructive">
                    Yes, delete account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </SectionCard>

          {/* Alert */}
          <SectionCard
            id="alert"
            title="Alert"
            description="Inline messages for contextual feedback."
          >
            <div className="space-y-3">
              <Alert>
                <Terminal className="size-4" />
                <AlertTitle>Heads up!</AlertTitle>
                <AlertDescription>
                  You can add components to your app using the CLI. Run the init
                  command to get started.
                </AlertDescription>
              </Alert>

              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Your session has expired. Please log in again to continue
                  accessing your account.
                </AlertDescription>
              </Alert>
            </div>
          </SectionCard>

          {/* Dropdown Menu */}
          <SectionCard
            id="dropdown-menu"
            title="Dropdown Menu"
            description="Contextual menus with nested actions and keyboard navigation."
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="outline" />}
              >
                <Settings data-icon="inline-start" /> Options
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <User className="size-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CreditCard className="size-4" />
                    Billing
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="size-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Bell className="size-4" />
                    Notifications
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="size-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SectionCard>

          {/* Avatar */}
          <SectionCard
            id="avatar"
            title="Avatar"
            description="User profile images with fallback initials."
          >
            <div className="flex flex-wrap items-center gap-4">
              <Avatar size="lg">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>

              <Avatar>
                <AvatarImage
                  src="https://github.com/vercel.png"
                  alt="Vercel"
                />
                <AvatarFallback>V</AvatarFallback>
              </Avatar>

              <Avatar size="sm">
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>

              <Avatar>
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>

              <Avatar size="lg">
                <AvatarFallback>ZK</AvatarFallback>
              </Avatar>
            </div>
          </SectionCard>

          {/* Tooltip */}
          <SectionCard
            id="tooltip"
            title="Tooltip"
            description="Contextual information on hover or focus."
          >
            <TooltipProvider>
              <div className="flex flex-wrap gap-3">
                <Tooltip>
                  <TooltipTrigger render={<Button variant="outline" />}>
                    <Copy data-icon="inline-start" /> Copy
                  </TooltipTrigger>
                  <TooltipContent>
                    Copy to clipboard
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger render={<Button variant="outline" />}>
                    <Share data-icon="inline-start" /> Share
                  </TooltipTrigger>
                  <TooltipContent>
                    Share with others
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger
                    render={<Button variant="outline" size="icon" />}
                  >
                    <Heart />
                  </TooltipTrigger>
                  <TooltipContent>
                    Add to favorites
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </SectionCard>

          {/* Progress */}
          <SectionCard
            id="progress"
            title="Progress"
            description="Visual indicators for task completion and loading states."
          >
            <div className="space-y-6">
              <Progress value={progressValue}>
                <ProgressLabel>Uploading…</ProgressLabel>
                <ProgressValue />
              </Progress>

              <Progress value={75}>
                <ProgressLabel>Storage Used</ProgressLabel>
                <ProgressValue />
              </Progress>
            </div>
          </SectionCard>

          {/* Toggle */}
          <SectionCard
            id="toggle"
            title="Toggle"
            description="Two-state buttons for toggling options on and off."
          >
            <div className="flex flex-wrap gap-2">
              <Toggle aria-label="Toggle bold">
                <Bold className="size-4" />
              </Toggle>
              <Toggle aria-label="Toggle italic">
                <Italic className="size-4" />
              </Toggle>
              <Toggle aria-label="Toggle underline">
                <Underline className="size-4" />
              </Toggle>
              <Toggle variant="outline" aria-label="Toggle star">
                <Star className="size-4" />
              </Toggle>
            </div>
          </SectionCard>

          {/* Separator */}
          <SectionCard
            id="separator"
            title="Separator"
            description="Visual dividers between sections of content."
          >
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium">Project Settings</h4>
                <p className="text-sm text-muted-foreground">
                  Manage your project configuration and preferences.
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium">Team Members</h4>
                <p className="text-sm text-muted-foreground">
                  Invite and manage who has access to this project.
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium">Danger Zone</h4>
                <p className="text-sm text-muted-foreground">
                  Irreversible actions like deleting the project.
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Popover */}
          <SectionCard
            id="popover"
            title="Popover"
            description="Floating panels anchored to a trigger element."
          >
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                <Calendar data-icon="inline-start" /> Schedule
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>Set a reminder</PopoverTitle>
                <PopoverDescription>
                  Choose when you&apos;d like to be reminded about this task.
                </PopoverDescription>
                <div className="mt-3 space-y-2">
                  <Input type="date" />
                  <Input type="time" />
                </div>
              </PopoverContent>
            </Popover>
          </SectionCard>

          {/* Toast / Sonner */}
          <SectionCard
            id="toast"
            title="Toast / Sonner"
            description="Temporary notifications for user feedback."
          >
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() =>
                  toast.success("Changes saved", {
                    description: "Your profile has been updated successfully.",
                  })
                }
              >
                Success Toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.error("Something went wrong", {
                    description: "Please try again or contact support.",
                  })
                }
              >
                Error Toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.info("New update available", {
                    description: "Version 2.0 is ready to install.",
                  })
                }
              >
                Info Toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast("Event scheduled", {
                    description: "Friday, March 14 at 2:00 PM",
                    action: {
                      label: "Undo",
                      onClick: () => toast("Event cancelled"),
                    },
                  })
                }
              >
                Toast with Action
              </Button>
            </div>
          </SectionCard>

          {/* Footer */}
          <footer className="pt-4 pb-12 text-center text-xs text-muted-foreground">
            Built with{" "}
            <a
              href="https://ui.shadcn.com"
              className="underline underline-offset-2 hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              shadcn/ui
            </a>
            ,{" "}
            <a
              href="https://nextjs.org"
              className="underline underline-offset-2 hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </a>
            , and{" "}
            <a
              href="https://tailwindcss.com"
              className="underline underline-offset-2 hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tailwind CSS
            </a>
          </footer>
        </main>
      </div>
    </div>
  )
}
