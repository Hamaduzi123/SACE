import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ScienceTechnologyInnovation() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Science, Technology and Innovation</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Innovative Minds Program</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <Image
                src="https://images.ctfassets.net/2h1qowfuxkq7/6yp5FsKdulApUZPQe866Q/7da26b60662e7e2e4e6a3d1bf483892e/We_have_launched_many_new_programs_and_initiatives_at_the_beginning_of_the_academic_year__and_we_have_a_plan_to_expand_our_s.jpg?w=1071&h=600&fl=progressive&q=85&fm=jpg&fit=fill"
                alt="Science, Technology and Innovation"
                width={400}
                height={300}
                className="rounded-lg"
              />
            </div>
            <div className="md:w-2/3">
              <p className="mb-4">
                The Innovative Minds Program encourages students to explore cutting-edge technologies and develop
                innovative solutions to real-world problems.
              </p>
              <h3 className="text-xl font-semibold mb-2">Program Description</h3>
              <p className="mb-4">
                This program offers workshops, competitions, and mentorship opportunities in various fields of science
                and technology, including robotics, artificial intelligence, and sustainable energy.
              </p>
              <h3 className="text-xl font-semibold mb-2">How to Join</h3>
              <ul className="list-disc list-inside mb-4">
                <li>Age Range: 12-18</li>
                <li>Location: Various QF facilities</li>
                <li>Duration: Year-round activities</li>
                <li>Cost: Free for QF school students</li>
              </ul>
              <p className="mt-4">
                For more information and to register for upcoming events, please visit the QF Science and Technology Hub
                website or contact your school's science department.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

