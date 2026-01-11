"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronRight } from "lucide-react"

type NavItem = {
  label: string
  href: string
  children?: NavItem[]
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "PUE Theatre & Booking", href: "/theatre-booking" },
  { label: "Approval for Enrichment Activities", href: "/approval-enrichment" },
  {
    label: "Enrichment at QF Schools",
    href: "/enrichment",
    children: [
      { label: "Community Service Activities", href: "/enrichment/community-service" },
      { label: "Mukhayamna", href: "/enrichment/mukhayamna" },
      {
        label: "Leadership",
        href: "/enrichment/leadership",
        children: [
          { label: "THIMUN Qatar", href: "/enrichment/leadership/thimun-qatar" },
          { label: "Qatar Leadership Conference", href: "/enrichment/leadership/qatar-leadership-conference" },
          { label: "Arabic MUN", href: "/enrichment/leadership/arabic-mun" },
          { label: "Debate at QF", href: "/enrichment/leadership/debate" },
          { label: "World Parliamentary Day", href: "/enrichment/leadership/parliamentary-day" },
        ],
      },
      { label: "Science, Technology and Innovation", href: "/enrichment/science-tech" },
      { label: "Culture Heritage and Identity", href: "/enrichment/culture-heritage" },
      { label: "Sports and Health", href: "/enrichment/sports-health" },
    ],
  },
]

export default function Navigation({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeDropdowns, setActiveDropdowns] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "visible"
    }

    return () => {
      document.body.style.overflow = "visible"
    }
  }, [isOpen])

  const toggleMenu = () => setIsOpen(!isOpen)

  const handleDropdownToggle = (label: string) => {
    setActiveDropdowns((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
  }

  const handleNavigation = (href: string) => {
    setIsOpen(false)
    setActiveDropdowns([])
    router.push(href)
  }

  const renderMobileMenuItem = (item: NavItem, depth = 0, index: number) => (
    <div
      key={item.label}
      className={`${depth > 0 ? "ml-4" : ""} transform transition-all duration-300 ease-in-out`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center justify-between py-2">
        <button
          onClick={() => handleNavigation(item.href)}
          className="text-lg font-medium text-white hover:text-gray-300 transition-colors duration-200"
        >
          {item.label}
        </button>
        {item.children && (
          <button
            onClick={() => handleDropdownToggle(item.label)}
            className="p-2 rounded-full hover:bg-gray-700 transition-colors duration-200"
            aria-label={`Toggle ${item.label} submenu`}
          >
            <ChevronRight
              className={`transform transition-transform duration-200 ${
                activeDropdowns.includes(item.label) ? "rotate-90" : ""
              }`}
            />
          </button>
        )}
      </div>
      {item.children && activeDropdowns.includes(item.label) && (
        <div className="mt-2">{item.children.map((child, index) => renderMobileMenuItem(child, depth + 1, index))}</div>
      )}
    </div>
  )

  return (
    <nav className={`${className} bg-black text-white relative z-50`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="https://prodconnectstorage02.blob.core.windows.net/files/md-0311c2d7-9a2e-407e-a87a-a736738dba03.png"
              alt="SACE Logo"
              width={140}
              height={140}
              className="mr-2"
            />
            <span className="text-2xl font-bold">SACE</span>
          </Link>
          <div className="hidden md:flex space-x-4">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <Link href={item.href} className="text-white transition-colors duration-200 relative">
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
                {item.children && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            className={`md:hidden bg-white text-black border-black transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
            onClick={toggleMenu}
          >
            {isOpen ? <X className="h-6 w-6 text-black" /> : <Menu className="h-6 w-6 text-black" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
      <div
        className={`fixed inset-x-0 top-0 bg-black bg-opacity-90 z-50 overflow-hidden transition-[height] duration-300 ease-in-out ${
          isOpen ? "h-screen" : "h-0"
        }`}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-end mb-4">
            <Button variant="outline" size="icon" className="text-black border-white bg-white" onClick={toggleMenu}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <div className="space-y-4 max-h-[calc(100vh-100px)] overflow-y-auto">
            {navItems.map((item, index) => renderMobileMenuItem(item, 0, index))}
          </div>
        </div>
      </div>
    </nav>
  )
}

