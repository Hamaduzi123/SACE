import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  const supportServices = [
    "Consultation",
    "International Trip support",
    "New Community Service Set up Support",
    "New Sports Activity Support",
    "Non teaching staff chaperones",
    "Partnership Support",
    "Student Forum Support",
    "Sponsorship Support",
    "Teacher Training",
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-16">
        <h1 className="text-4xl font-bold mb-4">Welcome to SACE</h1>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4">About Us</h2>
            <p className="mb-4">
              The Student Affairs and Community Engagement Department (SACE) within Pre-University Education (PUE)
              aspires to be a hub of excellence in student services and community engagement within Qatar Foundation
              Schools (QFS). Our mission is to lead initiatives that enhance student support, promote community
              engagement, and elevate the overall student experience.
            </p>
            <p className="mb-4">
              Committed to the growth and development of students within Qatar Foundation Schools (QFS) and the wider
              community, SACE endeavors to establish partnerships with esteemed institutions, highlight exemplary
              practices within QFS, and design and implement impactful student services and community engagement
              programs. Our goal is to tailor these initiatives to address the specific needs of students within their
              educational contexts, thereby contributing to the enrichment of the student journey in QFS.
            </p>
          </div>
          <div className="relative h-64 md:h-full">
            <Image
              src="https://images.ctfassets.net/2h1qowfuxkq7/3LLi6FfSoNNHnKMSCo0LOo/90badd8850e019b92b5ff439bfd032d5/Discover_PUE_invites_parents_to_learn_how_QF_schools_offer_their_child_-_qf_-__Hero.jpg"
              alt="PUE Students"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-4">Support Services</h2>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {supportServices.map((service, index) => (
            <li key={index} className="bg-gray-100 p-4 rounded-lg">
              {service}
            </li>
          ))}
        </ul>
        <Button asChild>
          <Link
            href="https://docs.google.com/forms/d/e/1FAIpQLSfFHIYGkudW9sAjqnKYlO1oBmD9fGxrKzMU0ly2YKkfAJzdGA/viewform"
            target="_blank"
            rel="noopener noreferrer"
          >
            Request SACE Support Services
          </Link>
        </Button>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-4">Explore SACE</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Enrichment Activities",
              image:
                "https://images.ctfassets.net/2h1qowfuxkq7/3pgvLJsudFkWxuj43IMbRH/b68823236217f139b19f12fb0387fc08/Students_Qatar_Academy_3.jpg?w=476&h=267&fl=progressive&q=85&fm=jpg&fit=fill",
              link: "/enrichment",
            },
            {
              title: "Enrichment Activities Approval",
              image:
                "https://images.ctfassets.net/2h1qowfuxkq7/6KCjnGS75dUIxyUbxqqTjg/b0ebfb6f8d7c5ea0ad33fed91f719d5a/Discover_PUE_invites_parents_to_learn_how_QF_schools_offer_their_child_-_qf_-_04.jpg?w=1071&h=600&fl=progressive&q=85&fm=jpg&fit=fill",
              link: "/approval-enrichment",
            },
            {
              title: "Theatre Booking",
              image:
                "https://lh3.googleusercontent.com/p/AF1QipNqAbTu6oJOO_T0mNSfRkBBtupqZeHeUtasXjqY=s1360-w1360-h1020",
              link: "/theatre-booking",
            },
          ].map((item, index) => (
            <Link href={item.link} key={index} className="block overflow-hidden">
              <div className="relative h-48 mb-2 transition-transform duration-300 ease-in-out hover:scale-110">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
              </div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

