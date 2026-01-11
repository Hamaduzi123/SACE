import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DebateAtQF() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Debate at QF</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Qatar Schools Debate League</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Debate at QF"
                width={400}
                height={300}
                className="rounded-lg"
              />
            </div>
            <div className="md:w-2/3">
              <p className="mb-4">
                Join the Qatar Schools Debate League and develop your critical thinking and public speaking skills.
              </p>
              <h3 className="text-xl font-semibold mb-2">HOW TO JOIN</h3>
              <ul className="list-disc list-inside mb-4">
                <li>Age Range: 11-18</li>
                <li>Location: Multaqa Student centre (see map for details)</li>
                <li>National competitions: Take place in schools around Qatar</li>
                <li>Team Qatar and teacher training: Multaqa in Education City</li>
              </ul>
              <h3 className="text-xl font-semibold mb-2">Sign Up Information</h3>
              <p>
                English debate sign up: You will receive an invitation to the QSDL Annual Community Meeting taking place
                on TBD, Sept 2024.
              </p>
              <p>
                Arabic School sign up form:{" "}
                <a
                  href="https://form.jotform.com/qatardebate/SchoolsReg2024"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://form.jotform.com/qatardebate/SchoolsReg2024
                </a>
              </p>
              <p>
                English School sign up form:{" "}
                <a
                  href="https://www.surveymonkey.com/r/JJ6MF9Y"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.surveymonkey.com/r/JJ6MF9Y
                </a>
              </p>
              <p className="mt-4">Who to contact:</p>
              <p>English debates: thussain@qf.org.qa</p>
              <p>Arabic debates: mmali@qf.org.qa</p>
              <p>
                Website:{" "}
                <a
                  href="https://qatardebate.org/"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://qatardebate.org/
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

