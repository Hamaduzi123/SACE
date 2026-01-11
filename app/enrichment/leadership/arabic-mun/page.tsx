import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ArabicMUN() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Arabic MUN</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>About Arabic MUN</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            The Arabic Training Conference is a one-day event running from 8:30am-5:30pm. Delegates will receive a half
            day of training and a half day of debate. This one-day training conference is an excellent opportunity for
            delegates to develop public speaking, negotiation, and diplomacy skills in Arabic.
          </p>
          <p className="mb-4 text-sm">
            مؤتمر التدريب باللغة العربية هو حدث يستمر ليوم واحد من الساعة 8:30 صباحًا حتى 5:30 مساءً. سيحصل المشاركون على
            نصف يوم من التدريب ونصف يوم من النقاش. يعد هذا المؤتمر التدريبي الذي يستمر ليوم واحد فرصة ممتازة للمشاركين
            لتطوير مهارات التحدث أمام الجمهور والتفاوض والدبلوماسية باللغة العربية.
          </p>
          <p>Application is by schools only.</p>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>How to Join</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Location:</strong> TBD
            </li>
            <li>
              <strong>Age Range:</strong> High School Students Only
            </li>
            <li>
              <strong>Education Needs:</strong> Arabic language
            </li>
            <li>
              <strong>Dates:</strong> 12 October 2024
            </li>
            <li>
              <strong>Type of service:</strong> Student Forum
            </li>
            <li>
              <strong>Cost:</strong> QAR 300
            </li>
          </ul>
          <div className="mt-4">
            <h3 className="font-semibold">Sign Up Information:</h3>
            <p>SIGN UP LINK (TBA)</p>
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

