import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EnrichmentAtQFSchools() {
  const enrichmentCategories = [
    { title: "Community Service Activities", href: "/enrichment/community-service" },
    { title: "Mukhayamna", href: "/enrichment/mukhayamna" },
    { title: "Leadership", href: "/enrichment/leadership" },
    { title: "Science, Technology and Innovation", href: "/enrichment/science-tech" },
    { title: "Culture Heritage and Identity", href: "/enrichment/culture-heritage" },
    { title: "Sports and Health", href: "/enrichment/sports-health" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-blue-800">Enrichment at QF Schools</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {enrichmentCategories.map((category, index) => (
          <Card key={index} className="bg-white">
            <CardHeader>
              <CardTitle className="text-blue-700">{category.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Link href={category.href} className="text-blue-600 hover:underline">
                Explore {category.title}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

