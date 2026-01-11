import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function WorldParliamentaryDay() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">World Parliamentary Day with the Shurra Council of Qatar</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>World Parliamentary Day</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="World Parliamentary Day"
                width={400}
                height={300}
                className="rounded-lg"
              />
            </div>
            <div className="md:w-2/3">
              <p className="mb-4">
                Experience the workings of parliamentary democracy and engage with the Shurra Council of Qatar on World
                Parliamentary Day.
              </p>
              <h3 className="text-xl font-semibold mb-2">Event Description</h3>
              <p className="mb-4">
                World Parliamentary Day provides students with a unique opportunity to learn about the legislative
                process, engage in debates on current issues, and interact with members of the Shurra Council of Qatar.
              </p>
              <h3 className="text-xl font-semibold mb-2">Event Details</h3>
              <ul className="list-disc list-inside mb-4">
                <li>Date: To be announced</li>
                <li>Location: Shurra Council Building, Doha</li>
                <li>Eligible participants: High school students</li>
              </ul>
              <p className="mt-4">
                For more information and registration details, please contact your school's administration or the Qatar
                Debate organization.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

