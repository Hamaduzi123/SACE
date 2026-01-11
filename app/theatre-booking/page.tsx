"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function TheatreBooking() {
  const [currentImage, setCurrentImage] = useState(0)
  const images = [
    "https://lh3.googleusercontent.com/p/AF1QipNqAbTu6oJOO_T0mNSfRkBBtupqZeHeUtasXjqY=s1360-w1360-h1020",
    "https://images.ctfassets.net/2h1qowfuxkq7/2idEtQntqSgJJGjVgpiwvK/eceaf5d1daeca2cafb8b38442cd8d0a4/Showtime__Returns_with_a_spotlight_on_Arabic_music_-_QF_-_Hero.jpg",
    "https://d12eu00glpdtk2.cloudfront.net/public/images/events/showtime-musicals-at-the-movies-qatar-foundation/qatar-foundation-showtime-qatar-min.jpeg",
  ]

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">PUE Theatre & Booking</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>About Our Theatre</CardTitle>
          <CardDescription>Experience world-class performances in our state-of-the-art facility</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            The Pre-University Education (PUE) Theatre is a 596-seater theatre located in the heart of Education City,
            Doha. It is complete with a comprehensive offering of sound and lighting equipment, and is suitable for a
            range of applications such as: performing arts events, conferences, workshops, and exhibitions.
          </p>
          <p className="mb-4">
            The theatre's seating may be retracted to create a large space, suitable for alternative setups where the
            sitting in rows does not meet the needs of your events. Furthermore, the ground level, stage level, and
            mezzanine level all have wheelchair access.
          </p>
          <div className="relative h-96 mb-4">
            <Image
              src={images[currentImage] || "/placeholder.svg"}
              alt={`Theatre image ${currentImage + 1}`}
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
            <Button className="absolute top-1/2 left-4 transform -translate-y-1/2" onClick={prevImage}>
              Previous
            </Button>
            <Button className="absolute top-1/2 right-4 transform -translate-y-1/2" onClick={nextImage}>
              Next
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Book the Theatre</CardTitle>
          <CardDescription>Contact us to reserve the theatre for your event</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">For QF schools, please use the following form to book the theatre:</p>
          <Button asChild className="mb-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSevgodGgLNX7mjpBhBvLr3Ww5PHJ1LEmqjb6ZnnsbOTddIFLg/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Theatre (QF Schools)
            </a>
          </Button>
          <p className="mb-4">For non-QF schools, please contact us at:</p>
          <p className="font-bold">Email: dpardy@qf.org.qa</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Location</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full aspect-w-16 aspect-h-9">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3606.6858724179865!2d51.427868!3d25.314756!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45df1efd7f95a7%3A0xd8a7832b5007d9e9!2sPUE%20Theater!5e0!3m2!1sen!2sus!4v1737495507358!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

