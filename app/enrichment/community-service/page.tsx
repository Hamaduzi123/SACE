import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const activities = [
  {
    title: "MICROGARDENS",
    description: "In collaboration with Qatar Foundation community gardens and QF Sustainability team.",
    details: [
      "Location: Community gardens, Education City- behind the villas opposite LAS building",
      "Age Range: K-12",
      "Dates: Year Long",
      "Type of service: Community Service Activities",
      "Objectives: Sustainability, Qatar Deserves the best",
      "Cost: No cost",
    ],
    contacts: [
      "Microfarm operator, Vicki Damalou: vicky@hadiqaa.com",
      "Dr. Nawal Al Sulaiti, QF Sustainability Manager: nhalsulaiti@qf.org.qa",
    ],
  },
  {
    title: "MANGROVE BEACH CLEANUP",
    description: "In collaboration with A Flower Each Spring Camp",
    details: [
      "Location: Al Khor",
      "Age Range: K-12",
      "Dates: Year Long- cooler months",
      "Type of service: Community Service Activities",
      "Objectives: Sustainability, Qatar Deserves the best",
      "Cost: No cost",
    ],
    contacts: [
      "Fawzi, for every spring a flower camp primary contact, (Arabic only): 50011757",
      "Adil El Tigani, for every spring a flower, main office: 55371325",
    ],
    website: "https://qbg.org.qa/qbg_programs/flower-each-spring-program/",
  },
  {
    title: "ABILITY FRIENDLY",
    description:
      "An internationally recognized program that provides the specific needs population with opportunities to fulfil and unlock their potential through various inclusive and accessible programs held locally, regionally and globally.",
    details: [
      "Location: Multaqa Student Centre",
      "Age Range: Ages 13-18",
      "Dates: Year Long",
      "Type of service: Community Service Activities",
    ],
    contacts: ["Ryan Moignard, Senior ASD/SEN Football Specialist", "Email: rmoignard@qf.org.qa", "Tel: 44546755"],
  },
  {
    title: "TREE PLANTING",
    description: "In collaboration with Quranic Botanical Gardens and the Friends of the Environment Centre",
    details: [
      "Location: Various",
      "Age Range: K-12",
      "Dates: Year Long",
      "Type of service: Community Service Activities",
      "Objectives: Sustainability, Qatar Deserves the best",
      "Cost: No cost",
    ],
    contacts: [
      "Quranic Botanical Gardens: Heba, Qbg@qf.org.qa",
      "Mohammed Hassona",
      "Dr. Khalid Mardini, Friends of the Environment Centre: km-fec@hotmail.com",
      "Department of Agriculture of Qatar, Baladiya: Bassam Al- Abrass 55778671, Abdelsattar 55778672",
    ],
  },
  {
    title: "ROFAQA PROGRAM",
    description: "A collaboration with Qatar Charity for an overseas service learning trip to Bangladesh.",
    details: [
      "Location: QF recreation centre",
      "Age Range: Grades 9-12, Ages 14-21",
      "Dates: Year Long",
      "Type of service: Community Service Activities",
      "Objectives: Sustainability, Humanitarian work, Visual arts",
      "Cost: QAR 3,000 for G9-10, QAR 7,000 for travel team aged 16-21",
    ],
    contacts: ["Fatima El Mahdi on studentenrichmenthub@qf.org.qa"],
  },
  {
    title: "KAHRAMAA ENERGY AWARENESS PARK",
    description: "Discover sustainability programs and education at Kahramaa Energy Awareness Park!",
    details: [
      "Location: https://www.km.qa/Pages/contactus.aspx",
      "Age Range: K-12",
      "Dates: Year Long",
      "Type of service: Community Service Activities",
      "Objectives: Sustainability, Qatar Deserves the best",
      "Cost: No cost",
    ],
    contacts: [
      "Kahramaa Energy Park, Maryam Ali Al Jaber: maaljaber@km.qa 5566 6717",
      "Fatima Said S M Al Mesnad: falmesnad@km.qa",
      "Community Awareness and Deve. Sec: communityawareness@km.qa",
    ],
    website: "https://www.km.qa/Tarsheed/Pages/TarsheedDetails.aspx?ItemID=8",
  },
]

export default function CommunityServiceActivities() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Community Service Activities</h1>

      <div className="grid gap-8">
        {activities.map((activity, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{activity.title}</CardTitle>
              <CardDescription>{activity.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">Details:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {activity.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Contacts:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {activity.contacts.map((contact, i) => (
                      <li key={i}>{contact}</li>
                    ))}
                  </ul>
                  {activity.website && (
                    <div className="mt-4">
                      <Button asChild>
                        <a href={activity.website} target="_blank" rel="noopener noreferrer">
                          Visit Website
                        </a>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

