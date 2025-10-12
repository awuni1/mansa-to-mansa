// constants/eventsData.ts

export interface Event {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  agenda: string[];
  registrationUrl: string;
  image: string;
  status: 'upcoming' | 'ongoing' | 'past';
}

const events: Event[] = [
  {
    id: 1,
    title: "Intro Talk",
    subtitle: "What is Mansa To Mansa?",
    date: "Sun. 12th Oct 2025",
    time: "7:00 PM GMT",
    venue: "WhatsApp Community",
    description: "Join us for our first-ever Mansa-to-Mansa community event! Our founder will officially introduce Mansa-to-Mansa, sharing the vision that inspired this movement, our mission to connect, empower, and elevate minds across Africa and beyond, and how you can be part of our growing community.",
    agenda: [
      "Founder's Address & Story",
      "Open Q&A and Networking",
      "Community Vision Discussion"
    ],
    registrationUrl: "https://www.mansa-to-mansa.org/signup",
    image: "/event-intro.jpg",
    status: "ongoing"
  }
];

export default events;
