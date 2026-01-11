import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const camps = [
  {
    title: "MUKHAYAMNA KIDS CAMP",
    ageRange: "5-6 years old",
    location: "Academyati",
    dates: "04 Aug- 15 Aug 2024",
    signUp: "72054558",
    fees: "QAR 1200 for early registration, QAR 1700 after 4 July 2024",
  },
  {
    title: "MUKHAYAMNA BOYS CAMP",
    ageRange: "7-13 years old",
    location: "Awsaj Academy",
    dates: "28 July- 12 Aug 2024",
    signUp: "72054558",
    fees: "QAR 2400 for early registration, QAR 2900 after 4 July 2024",
  },
  {
    title: "MUKHAYAMNA GIRLS CAMP",
    ageRange: "7-13 years old",
    location: "Awsaj Academy",
    dates: "04 Aug- 15 Aug 2024",
    signUp: "72054558",
    fees: "QAR 2400 for early registration, QAR 2900 after 4 July 2024",
  },
  {
    title: "MUKAYAMNA LEADERSHIP CAMP",
    ageRange: "14-17 years old",
    location: "Awsaj Academy",
    dates: "30 June- 8 July 2024",
    signUp: "72054558",
    fees: "QAR 2400 for early registration, QAR 2900 after 4 July 2024",
  },
  {
    title: "MUKHAYAMNA ARTS CAMP",
    ageRange: "5 - 16",
    location: "Recreation centre, EC",
    dates: "7/7/2024 - 26/7/2024",
    signUp: "TBA",
    fees: "TBA",
  },
]

export default function Mukhayamna() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Mukhayamna</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>About Mukhayamna</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            The annual summer camp program is designed for students, catering to their diverse interests and
            characteristics such as gender, skills, and age. In collaboration with the Tarbeya Center, under the
            leadership of Salah Al Yafei, our team excels in curating activities that highlight each participant's
            talents, leaving a lasting impression on participants, parents, and spectators alike.
          </p>
          <p className="mb-4 text-sm">
            تم تصميم برنامج المخيم الصيفي السنوي للطلاب، لتلبية اهتماماتهم وتفضيلاتهم المتنوعة والتي تشمل الجنس
            والمهارات والعمر. بالتعاون مع مركز التربية بقيادة صلاح اليافعي، يبرع فريقنا في تنظيم أنشطة تبرز مواهب كل
            مشارك، تاركاً انطباعاً دائماً على المشاركين وأولياء الأمور والمشاهدين على حد سواء.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        {camps.map((camp, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{camp.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>
                  <strong>Age Range:</strong> {camp.ageRange}
                </li>
                <li>
                  <strong>Location:</strong> {camp.location}
                </li>
                <li>
                  <strong>Dates:</strong> {camp.dates}
                </li>
                <li>
                  <strong>Sign Up:</strong> {camp.signUp}
                </li>
                <li>
                  <strong>Fees:</strong> {camp.fees}
                </li>
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

