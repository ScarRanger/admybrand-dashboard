"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Settings,
  Menu,
  Search,
  Filter,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const sidebarItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    icon: FileText,
    label: "Reports",
    href: "/reports",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/settings",
  },
];

const SidebarContent = ({ onItemClick }: { onItemClick?: () => void }) => (
  <div className="flex h-full flex-col bg-gradient-to-b from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 backdrop-blur-md border-r border-gray-200/40 dark:border-gray-700/40">
    {/* Logo */}
    <div className="flex h-16 items-center border-b border-gray-200/30 dark:border-gray-700/30 px-6 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:from-transparent dark:via-gray-900/20 dark:to-transparent backdrop-blur-sm">
      <div className="flex items-center space-x-2">
        <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 shadow-lg" />
        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">ADmyBRAND</span>
      </div>
    </div>

    {/* Navigation */}
    <nav className="flex-1 space-y-2 p-4">
      {sidebarItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={onItemClick}
          className={cn(
            "flex items-center space-x-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200",
            "hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-700 hover:shadow-sm",
            "dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 dark:hover:text-blue-300",
            "text-gray-700 dark:text-gray-300 backdrop-blur-sm"
          )}
        >
          <item.icon className="h-5 w-5" />
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  </div>
);

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow overflow-y-auto">
          <SidebarContent />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent side="left" className="p-0 w-64 bg-gradient-to-b from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 backdrop-blur-md">
          <SidebarContent onItemClick={() => setIsSidebarOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 backdrop-blur-md px-4 shadow-lg shadow-gray-200/20 dark:shadow-gray-900/20 sm:gap-x-6 sm:px-6 lg:px-8">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 transition-all duration-200"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open sidebar</span>
          </Button>

          {/* App Title */}
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100 hidden sm:block">
              ADmyBRAND Insights
            </h1>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="relative flex flex-1 items-center">
              <div className="relative flex-1 max-w-md">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                </div>
                <Input
                  className="pl-10 pr-4 rounded-xl bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 border-gray-200/60 dark:border-gray-700/60 focus:border-blue-300/60 dark:focus:border-blue-600/60 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              {/* Filters */}
              <div className="ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                  className={cn(
                    "transition-all duration-200 rounded-xl backdrop-blur-sm",
                    "hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-blue-300/60",
                    "dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 dark:hover:border-blue-600/60",
                    isFiltersOpen && "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30"
                  )}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200 dark:bg-gray-700" />
              
              {/* Theme Toggle */}
              <ThemeToggle />
              
              {/* Profile dropdown */}
              <div className="flex items-center gap-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="Profile" />
                  <AvatarFallback>AB</AvatarFallback>
                </Avatar>
                <div className="hidden lg:flex lg:flex-col lg:text-sm lg:leading-4">
                  <span className="font-medium text-gray-900 dark:text-gray-100">Admin User</span>
                  <span className="text-gray-500 dark:text-gray-400">admin@admybrand.com</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Filters Panel */}
        <div
          className={cn(
            "border-b border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 backdrop-blur-md transition-all duration-300 ease-in-out overflow-hidden",
            isFiltersOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">Filters</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsFiltersOpen(false)}
                className="rounded-xl hover:bg-gradient-to-r hover:from-red-50 hover:to-rose-50 dark:hover:from-red-900/30 dark:hover:to-rose-900/30 transition-all duration-200"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Date Range
                </label>
                <Input placeholder="Select date range" className="rounded-xl bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 border-gray-200/60 dark:border-gray-700/60 backdrop-blur-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Status
                </label>
                <Input placeholder="Select status" className="rounded-xl bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 border-gray-200/60 dark:border-gray-700/60 backdrop-blur-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category
                </label>
                <Input placeholder="Select category" className="rounded-xl bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 border-gray-200/60 dark:border-gray-700/60 backdrop-blur-sm" />
              </div>
            </div>
            <div className="mt-4 flex justify-end space-x-2">
              <Button variant="outline" size="sm" className="rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-700/50 dark:hover:to-gray-800/50 transition-all duration-200 backdrop-blur-sm">
                Clear Filters
              </Button>
              <Button size="sm" className="rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-700 hover:via-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200">Apply Filters</Button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 via-gray-50 to-white dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
