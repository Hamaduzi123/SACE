import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CultureHeritageIdentity() {
  const workshops = [
    {
      title: "Traditional Qatari Art",
      description: "Learn about traditional Qatari art forms and create your own masterpiece.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Qatari Cuisine Workshop",
      description: "Discover the flavors of Qatar and learn to cook traditional dishes.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Arabic Calligraphy",
      description: "Explore the art of Arabic calligraphy and its cultural significance.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Qatari Music and Dance",
      description: "Experience traditional Qatari music and learn folk dances.",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Culture Heritage and Identity</h1>

      <p className="text-xl mb-8">
        Explore and celebrate Qatar's rich cultural heritage through our diverse workshops and activities.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {workshops.map((workshop, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{workshop.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Image
                src="https://images.ctfassets.net/2h1qowfuxkq7/6yp5FsKdulApUZPQe866Q/7da26b60662e7e2e4e6a3d1bf483892e/We_have_launched_many_new_programs_and_initiatives_at_the_beginning_of_the_academic_year__and_we_have_a_plan_to_expand_our_s.jpg?w=1071&h=600&fl=progressive&q=85&fm=jpg&fit=fill"
                alt={workshop.title}
                width={300}
                height={200}
                className="rounded-lg mb-4"
              />
              <p>{workshop.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

