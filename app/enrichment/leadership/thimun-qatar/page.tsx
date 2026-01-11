import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ThimunQatar() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">THIMUN Qatar</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>About THIMUN Qatar</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            The Hague International Model United Nations (THIMUN) Qatar is the largest Model United Nations conference
            in the Middle East. The THIMUN Foundation's philosophy is that events are run and organized by high school
            students for high school students. THIMUN Qatar welcomes over 30 schools to its conference each year, with
            half of them residing outside of Qatar.
          </p>
          <p className="mb-4">
            THIMUN Qatar participants have the opportunity to meet and interact with a diverse range of students from
            virtually every continent, creating a microcosm of the United Nations each January in Doha. Students also
            run and participate in a mock International Court of Justice, as well as engage in foreign language
            committees where global issues are debated in French.
          </p>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>How to Join</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Age Range:</strong> High School Students Only (15-18 years Old)
            </li>
            <li>
              <strong>Education Needs:</strong> Previous MUN Experience or part of an existing MUN School Club
            </li>
            <li>
              <strong>Dates:</strong> 28 - 31 January 2025
            </li>
            <li>
              <strong>Type of Activity:</strong> Student Forum
            </li>
            <li>
              <strong>Cost:</strong> QAR 800
            </li>
            <li>
              <strong>Location:</strong> Qatar National Convention Centre (QNCC)
            </li>
          </ul>
          <div className="mt-4 space-y-4">
            <h3 className="font-semibold">Sign Up Information:</h3>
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
          </div>
          <div className="mt-4">
            <h3 className="font-semibold">Contact Information:</h3>
            <p>THIMUN Qatar Office at thimunqatar@qf.org.qa</p>
          </div>
          <div className="mt-4">
            <Button asChild>
              <a href="https://qatar.thimun.org/" target="_blank" rel="noopener noreferrer">
                Visit THIMUN Qatar Website
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

