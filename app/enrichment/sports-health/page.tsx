import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SportsHealth() {
  const activities = [
    {
      title: "Football Academy",
      description: "Join our football academy and develop your skills under professional coaches.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Swimming Classes",
      description: "Learn to swim or improve your technique with our certified instructors.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Yoga for Students",
      description: "Discover the benefits of yoga for both physical and mental well-being.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Nutrition Workshop",
      description: "Learn about healthy eating habits and balanced nutrition for students.",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Sports and Health</h1>

      <p className="text-xl mb-8">
        Engage in various sports activities and learn about maintaining a healthy lifestyle.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {activities.map((activity, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{activity.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Image
                src="https://images.ctfassets.net/2h1qowfuxkq7/6yp5FsKdulApUZPQe866Q/7da26b60662e7e2e4e6a3d1bf483892e/We_have_launched_many_new_programs_and_initiatives_at_the_beginning_of_the_academic_year__and_we_have_a_plan_to_expand_our_s.jpg?w=1071&h=600&fl=progressive&q=85&fm=jpg&fit=fill"
                alt={activity.title}
                width={300}
                height={200}
                className="rounded-lg mb-4"
              />
              <p>{activity.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

