import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Leadership() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Leadership</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Leadership Programs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <Image
                src="https://images.ctfassets.net/2h1qowfuxkq7/6yp5FsKdulApUZPQe866Q/7da26b60662e7e2e4e6a3d1bf483892e/We_have_launched_many_new_programs_and_initiatives_at_the_beginning_of_the_academic_year__and_we_have_a_plan_to_expand_our_s.jpg?w=1071&h=600&fl=progressive&q=85&fm=jpg&fit=fill"
                alt="Leadership Programs"
                width={400}
                height={300}
                className="rounded-lg"
              />
            </div>
            <div className="md:w-2/3">
              <p className="mb-4">
                Our leadership programs aim to develop the next generation of leaders through various activities and
                initiatives.
              </p>
              <h3 className="text-xl font-semibold mb-2">HOW TO JOIN</h3>
              <ul className="list-disc list-inside mb-4">
                <li>Age Range: High School Students Only (15-18 years Old)</li>
                <li>Education Needs: Previous MUN Experience or part of an existing MUN School Club</li>
                <li>Dates: 28 - 31 January 2025</li>
                <li>Type of Activity: Student Forum</li>
                <li>Cost: QAR 800</li>
                <li>Location: Qatar National Convention Centre (QNCC)</li>
              </ul>
              <h3 className="text-xl font-semibold mb-2">Sign Up Information</h3>
              <p>
                Delegate registration:{" "}
                <a
                  href="https://qatar.thimun.org/conference/register/"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://qatar.thimun.org/conference/register/
                </a>{" "}
                (deadline: September 17th 2024)
              </p>
              <p>
                Student officer or special committee application:{" "}
                <a
                  href="https://qatar.thimun.org/conference/applications/"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://qatar.thimun.org/conference/applications/
                </a>{" "}
                (deadline: September 17 2024)
              </p>
              <p className="mt-4">Who to contact: THIMUN Qatar Office at thimunqatar@qf.org.qa</p>
              <p>
                Website:{" "}
                <a
                  href="https://qatar.thimun.org/"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://qatar.thimun.org/
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Debate at QF</CardTitle>
          </CardHeader>
          <CardContent>
            <Link href="/enrichment/leadership/debate" className="text-blue-600 hover:underline">
              Learn more about Debate at QF
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>World Parliamentary Day</CardTitle>
          </CardHeader>
          <CardContent>
            <Link href="/enrichment/leadership/parliamentary-day" className="text-blue-600 hover:underline">
              Learn more about World Parliamentary Day
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

