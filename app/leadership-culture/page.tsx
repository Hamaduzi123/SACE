import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LeadershipCulture() {
  const leadershipTeam = [
    { name: "Dr. Jane Smith", role: "President", image: "/placeholder.svg?height=200&width=200" },
    {
      name: "Prof. John Doe",
      role: "Vice President of Academic Affairs",
      image: "/placeholder.svg?height=200&width=200",
    },
    { name: "Dr. Emily Brown", role: "Dean of Students", image: "/placeholder.svg?height=200&width=200" },
    { name: "Mr. Michael Johnson", role: "Chief Financial Officer", image: "/placeholder.svg?height=200&width=200" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Leadership, Culture, and Heritage</h1>

      <Tabs defaultValue="leadership">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="leadership">Leadership</TabsTrigger>
          <TabsTrigger value="culture">Culture</TabsTrigger>
          <TabsTrigger value="heritage">Heritage</TabsTrigger>
        </TabsList>

        <TabsContent value="leadership">
          <h2 className="text-3xl font-bold mb-4">Our Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipTeam.map((leader) => (
              <Card key={leader.name}>
                <CardHeader>
                  <Image
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    width={200}
                    height={200}
                    className="rounded-full mx-auto"
                  />
                </CardHeader>
                <CardContent className="text-center">
                  <h3 className="text-xl font-semibold">{leader.name}</h3>
                  <p className="text-muted-foreground">{leader.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="culture">
          <h2 className="text-3xl font-bold mb-4">Our Culture</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Diversity and Inclusion</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  At PUE, we celebrate diversity and foster an inclusive environment where all individuals are valued
                  and respected. Our community is enriched by the unique perspectives and experiences of our students,
                  faculty, and staff.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Innovation and Creativity</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  We encourage innovative thinking and creative problem-solving across all disciplines. Our culture of
                  experimentation and exploration empowers students to push boundaries and make meaningful contributions
                  to their fields.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Collaboration and Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  PUE fosters a collaborative environment where students, faculty, and staff work together to achieve
                  common goals. We believe in the power of community and the importance of building strong
                  relationships.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Lifelong Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  We are committed to the pursuit of knowledge and personal growth. Our culture of lifelong learning
                  extends beyond the classroom, encouraging continuous development and curiosity.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="heritage">
          <h2 className="text-3xl font-bold mb-4">Our Heritage</h2>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Founding and Early Years</CardTitle>
                <CardDescription>Established in 1885</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  PUE was founded with a vision to provide accessible, quality education to all. From its humble
                  beginnings as a small teacher's college, PUE has grown into a comprehensive university while
                  maintaining its commitment to educational excellence.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Growth and Development</CardTitle>
                <CardDescription>20th Century Expansion</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Throughout the 20th century, PUE expanded its programs and facilities, becoming a leader in
                  educational research and innovation. The university played a crucial role in shaping educational
                  policies and practices both locally and nationally.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Modern Era</CardTitle>
                <CardDescription>21st Century and Beyond</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Today, PUE continues to build on its rich heritage while adapting to the challenges of the 21st
                  century. We remain committed to our founding principles while embracing new technologies and
                  pedagogical approaches to prepare students for the future.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

