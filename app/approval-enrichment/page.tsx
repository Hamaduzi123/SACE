import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Plane, HeartHandshake } from "lucide-react"

export default function ApprovalEnrichment() {
  const categories = [
    {
      title: "Student Enrichment After-School Activities",
      description:
        "Plan and organize engaging after-school programs for students, including sports, arts, and academic clubs.",
      examples: "Science clubs, basketball teams, music workshops",
      icon: <BookOpen className="w-12 h-12 mb-4 text-blue-600" />,
    },
    {
      title: "Student Enrichment Trips",
      description:
        "Organize exciting trips, whether local or international, to enhance students' learning experiences.",
      examples: "Museum visits, study tours, cultural exchanges, and international competitions",
      icon: <Plane className="w-12 h-12 mb-4 text-green-600" />,
    },
    {
      title: "Fundraising Activities for Schools",
      description: "Host meaningful fundraising events to support school initiatives or community causes.",
      examples: "Charity walks, donation drives",
      icon: <HeartHandshake className="w-12 h-12 mb-4 text-red-600" />,
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4 text-center">Welcome to the Student Enrichment Activities Portal</h1>
      <p className="text-xl mb-8 text-center max-w-3xl mx-auto">
        Easily apply for after-school activities, trips, and fundraisers using this application form. Select your
        activity type within the form, and we'll guide you through the rest!
      </p>

      <h2 className="text-3xl font-bold mb-6 text-center">Categories of Activities</h2>
      <p className="text-lg mb-8 text-center">
        Explore the types of activities you can apply for and get started right now!
      </p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {categories.map((category, index) => (
          <Card key={index} className="flex flex-col h-full">
            <CardHeader>
              <div className="flex justify-center">{category.icon}</div>
              <CardTitle className="text-center">{category.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription className="text-base mb-4">{category.description}</CardDescription>
              <p className="font-semibold">Examples:</p>
              <p>{category.examples}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="text-2xl">How to Apply</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2">
            <li>Click the Application Button below.</li>
            <li>
              Select Your Activity Type: Choose from after-school activities, trips, or fundraising within the form.
            </li>
            <li>Complete and Submit: Provide all necessary details, and we'll review your application promptly.</li>
          </ol>
        </CardContent>
      </Card>

      <div className="text-center mb-12">
        <Button asChild size="lg" className="text-lg px-8 py-6">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdobuPRDsvgZm1tvLkSRt3_nROjsPnCkd3F2rerpvP6wbywhQ/viewform?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            👉 Apply Now
          </a>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Need Help?</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            If you have any questions or need support, contact us at{" "}
            <a href="mailto:studentenrichmenthub@qf.org.qa" className="text-blue-600 hover:underline">
              studentenrichmenthub@qf.org.qa
            </a>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

