export interface CampusItem {
  id: string;
  name: string;
  category: string;
  status: "Borrow" | "Lend";
  duration: string;
  location: string;
  color: string;
  description: string;
  owner: string;
  /** Optional photo (data URL) uploaded when listing the item. */
  image?: string;
}

export const categories = [
  "Books",
  "Electronics",
  "Sports",
  "Tools",
  "Clothes",
  "College Stuff",
] as const;

export const items: CampusItem[] = [
  {
    id: "scientific-calculator",
    name: "Scientific Calculator",
    category: "Electronics",
    status: "Borrow",
    duration: "2 weeks",
    location: "Hostel B, Room 204",
    color: "bg-sky-100",
    description:
      "Casio fx-991EX scientific calculator. Perfect for engineering math, physics, and stats exams. Fully working, batteries included.",
    owner: "Priya S.",
  },
  {
    id: "lab-coat",
    name: "Lab Coat",
    category: "Clothes",
    status: "Lend",
    duration: "1 week",
    location: "Science Block, Lab 3",
    color: "bg-rose-100",
    description:
      "Clean white lab coat, size M. Required for chemistry and biology practicals. Washed after every use.",
    owner: "Rahul M.",
  },
  {
    id: "arduino-kit",
    name: "Arduino Kit",
    category: "Electronics",
    status: "Borrow",
    duration: "3 days",
    location: "Hostel A, Common Room",
    color: "bg-amber-100",
    description:
      "Arduino Uno starter kit with breadboard, jumper wires, LEDs, resistors, and sensors. Great for IoT and embedded projects.",
    owner: "Ananya K.",
  },
  {
    id: "hdmi-cable",
    name: "HDMI Cable",
    category: "Electronics",
    status: "Borrow",
    duration: "1 day",
    location: "Library, 2nd Floor Desk",
    color: "bg-emerald-100",
    description:
      "2-meter HDMI cable for presentations and movie nights. Works with laptops, projectors, and TVs.",
    owner: "Dev P.",
  },
  {
    id: "data-structures-textbook",
    name: "Data Structures Textbook",
    category: "Books",
    status: "Lend",
    duration: "1 month",
    location: "Hostel C, Room 112",
    color: "bg-violet-100",
    description:
      "Introduction to Algorithms (CLRS) in good condition. Helpful for DSA coursework and interview prep.",
    owner: "Sneha R.",
  },
  {
    id: "badminton-racket",
    name: "Badminton Racket",
    category: "Sports",
    status: "Borrow",
    duration: "1 day",
    location: "Sports Complex, Court 2",
    color: "bg-lime-100",
    description:
      "Yonex badminton racket with a fresh grip. Shuttlecocks included if you need them.",
    owner: "Arjun T.",
  },
  {
    id: "screwdriver-set",
    name: "Screwdriver Set",
    category: "Tools",
    status: "Lend",
    duration: "3 days",
    location: "Workshop, Ground Floor",
    color: "bg-orange-100",
    description:
      "32-piece precision screwdriver set. Handy for laptop repairs, bike fixes, and DIY projects.",
    owner: "Meera J.",
  },
  {
    id: "formal-blazer",
    name: "Formal Blazer",
    category: "Clothes",
    status: "Borrow",
    duration: "2 days",
    location: "Hostel D, Room 301",
    color: "bg-cyan-100",
    description:
      "Navy formal blazer, size L. Ideal for placement interviews, presentations, and fest events.",
    owner: "Karan V.",
  },
];
