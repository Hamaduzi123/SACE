import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-200 text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start">
          <div className="mb-4 md:mb-0">
            <h2 className="text-lg font-semibold">Contact PUE</h2>
            <p>Email: studentenrichmenthub@qf.org.qa</p>
            <p>Phone: 4454 0534</p>
            <p>Address: Education center in Ar-Rayyan</p>
          </div>
          <div className="mt-4 md:mt-0">
            <h2 className="text-lg font-semibold mb-2">Quick Links</h2>
            <ul className="space-y-1">
              <li>
                <Link href="/enrichment" className="hover:underline">
                  Enrichment
                </Link>
              </li>
              <li>
                <Link href="/theatre-booking" className="hover:underline">
                  Theatre Booking
                </Link>
              </li>
              <li>
                <Link href="/approval-enrichment" className="hover:underline">
                  Enrichment Approval
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-left">
          <p>&copy; 2025 SACE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

