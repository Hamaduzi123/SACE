import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function QatarLeadershipConference() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Qatar Leadership Conference</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>About Qatar Leadership Conference</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            The Qatar Leadership Conference (QLC), a project run by THIMUN Qatar, is the largest professional
            development conference devoted to high school students and teachers in the Middle East. The conference is
            designed around the concept of developing youth and teacher leadership.
          </p>
          <p className="mb-4">
            QLC embraces the THIMUN philosophy of student leadership, whereby student leadership teams organize and run
            their peers' conferences. The conference brings together student and teacher participants, as well as
            regional and international industry leaders, to exchange ideas and develop partnerships.
          </p>
          <p>
            The conference is based on an open format where participants can choose which workshop to attend over eleven
            workshop sessions. With over 44 workshops to choose from during the two-and-a-half-day event, the QLC
            provides multiple opportunities to engage in thought-provoking workshops and develop tangible skills.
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
              <strong>Age Range:</strong> 16 - 24 Years Old
            </li>
            <li>
              <strong>Dates:</strong> 8 - 9 November 2024
            </li>
            <li>
              <strong>Type of Activity:</strong> Student Forum
            </li>
            <li>
              <strong>Cost:</strong> QAR 800
            </li>
          </ul>
          <div className="mt-4 space-y-4">
            <h3 className="font-semibold">Sign Up Information:</h3>
            <p>
              For participants (organization-based delegations):{" "}
              <a
                href="https://qatar.thimun.org/qlc/"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://qatar.thimun.org/qlc/
              </a>{" "}
              (Deadline: June 30 2024)
            </p>
            <p>
              For presenters:{" "}
              <a
                href="https://qatar.thimun.org/qatar-leadership-conference-online/apply-to-present-at-the-qatar-leadership-conference/"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply to present at the Qatar Leadership Conference
              </a>{" "}
              (Deadline: September 17 2024)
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

