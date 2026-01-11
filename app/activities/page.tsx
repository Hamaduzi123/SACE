import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Music, Book, Users, Award } from "lucide-react"

export default function Activities() {
  const activities = [
    { category: "Academic", items: ["Debate Club", "Math Olympiad", "Science Fair", "Model UN"] },
    { category: "Arts", items: ["Theatre Group", "Choir", "Art Club", "Photography Society"] },
    { category: "Sports", items: ["Soccer Team", "Basketball Club", "Swimming", "Athletics"] },
    {
      category: "Community",
      items: ["Volunteer Club", "Environmental Society", "Student Government", "Peer Tutoring"],
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">PUE Activities</h1>

      <Tabs defaultValue="academic">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="academic">Academic</TabsTrigger>
          <TabsTrigger value="arts">Arts</TabsTrigger>
          <TabsTrigger value="sports">Sports</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>
        {activities.map((category) => (
          <TabsContent key={category.category} value={category.category.toLowerCase()}>
            <div className="grid md:grid-cols-2 gap-6">
              {category.items.map((item) => (
                <Card key={item}>
                  <CardHeader>
                    <CardTitle>{item}</CardTitle>
                    <CardDescription>Join our {item} and enhance your skills</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>
                      Participate in exciting {category.category.toLowerCase()} activities and events throughout the
                      year.
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <section className="mt-16">
        <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Annual Science Fair", date: "May 15, 2023", icon: <Book className="h-6 w-6" /> },
            { title: "Spring Concert", date: "April 22, 2023", icon: <Music className="h-6 w-6" /> },
            { title: "Intramural Sports Tournament", date: "June 1-5, 2023", icon: <Award className="h-6 w-6" /> },
            { title: "Community Service Day", date: "May 8, 2023", icon: <Users className="h-6 w-6" /> },
            { title: "Cultural Festival", date: "July 10-12, 2023", icon: <Calendar className="h-6 w-6" /> },
          ].map((event) => (
            <Card key={event.title}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {event.icon}
                  <span className="ml-2">{event.title}</span>
                </CardTitle>
                <CardDescription>{event.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Join us for this exciting event and be a part of the PUE community!</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

