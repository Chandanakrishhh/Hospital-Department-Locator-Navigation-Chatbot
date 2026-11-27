// Hospital department knowledge base
// Used by the system prompt and for recommendations

export interface Department {
  id: string;
  name: string;
  aliases: string[];
  floor: string;
  building: string;
  wing: string;
  room: string;
  phone: string;
  hours: string;
  description: string;
  directionsFromMain: string;
  directionsFromEmergency: string;
  tags: string[]; // for simple recommendations
}

export const departments: Department[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    aliases: ["heart", "cardiac", "cardio"],
    floor: "3",
    building: "Main Building",
    wing: "Central",
    room: "301–320",
    phone: "+91-11-2345-1001",
    hours: "Mon–Sat 8:00 AM – 6:00 PM",
    description: "Heart care, ECG, echocardiography, stress tests, and cardiology consultations.",
    directionsFromMain:
      "Enter through the Main Entrance → walk straight past the information desk → take the central elevators to Floor 3 → turn left → Cardiology is along the corridor (Rooms 301-320).",
    directionsFromEmergency:
      "From Emergency Complex → follow the covered walkway to Main Building → take elevators to Floor 3 → turn left.",
    tags: ["heart", "chest pain", "ecg", "blood pressure"],
  },
  {
    id: "emergency",
    name: "Emergency / ER",
    aliases: ["er", "casualty", "trauma", "accident"],
    floor: "Ground",
    building: "Emergency Complex",
    wing: "Separate Building",
    room: "ER Bay 1-12",
    phone: "+91-11-2345-1911",
    hours: "24 hours / 7 days",
    description: "24/7 emergency care for accidents, trauma, and critical conditions.",
    directionsFromMain:
      "Exit Main Entrance → turn right → follow the red Emergency signs → 2-minute walk along the covered pathway to the Emergency Complex.",
    directionsFromEmergency: "You are already at the Emergency department.",
    tags: ["emergency", "accident", "trauma", "urgent", "bleeding"],
  },
  {
    id: "radiology",
    name: "Radiology & Imaging",
    aliases: ["xray", "x-ray", "mri", "ct scan", "ultrasound", "scan"],
    floor: "1",
    building: "Main Building",
    wing: "East Corridor",
    room: "110–145",
    phone: "+91-11-2345-1100",
    hours: "Mon–Sat 7:00 AM – 8:00 PM, Sun 8:00 AM – 2:00 PM",
    description: "X-Ray, CT, MRI, Ultrasound, and other diagnostic imaging services.",
    directionsFromMain:
      "Enter Main Entrance → turn right at the information desk → follow yellow floor markings → Radiology is on Floor 1 East wing.",
    directionsFromEmergency:
      "From Emergency → covered walkway to Main Building → Floor 1 East corridor.",
    tags: ["scan", "xray", "mri", "imaging", "fracture"],
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    aliases: ["medicine", "chemist", "drugstore"],
    floor: "Ground",
    building: "Main Building",
    wing: "Near Main Lobby",
    room: "Lobby Level",
    phone: "+91-11-2345-1200",
    hours: "Mon–Sat 8:00 AM – 10:00 PM, Sun 9:00 AM – 6:00 PM",
    description: "In-patient and out-patient pharmacy. Prescription medicines available.",
    directionsFromMain:
      "Enter Main Entrance → the Pharmacy is immediately on your right, next to the ATM.",
    directionsFromEmergency:
      "From Emergency Complex → covered walkway → Main Building lobby → Pharmacy on the right.",
    tags: ["medicine", "prescription", "drugs"],
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    aliases: ["ortho", "bone", "joint", "fracture"],
    floor: "4",
    building: "Main Building",
    wing: "West",
    room: "401–425",
    phone: "+91-11-2345-1400",
    hours: "Mon–Sat 9:00 AM – 5:00 PM",
    description: "Bone, joint, fracture care, sports injuries, and orthopedic surgery consultations.",
    directionsFromMain:
      "Main Entrance → central elevators → Floor 4 → turn right (West wing) → Orthopedics corridor.",
    directionsFromEmergency:
      "Emergency → Main Building → elevators to Floor 4 → West wing.",
    tags: ["bone", "joint", "fracture", "sprain", "knee", "back pain"],
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    aliases: ["child", "children", "kids", "paediatric"],
    floor: "2",
    building: "East Wing",
    wing: "East Wing",
    room: "E201–E230",
    phone: "+91-11-2345-1500",
    hours: "Mon–Sat 9:00 AM – 6:00 PM",
    description: "Child health, vaccinations, pediatric consultations, and child-friendly facilities.",
    directionsFromMain:
      "Main Entrance → follow signs to East Wing (covered corridor) → elevators to Floor 2 → Pediatrics.",
    directionsFromEmergency:
      "Emergency → Main Building → East Wing corridor → Floor 2.",
    tags: ["child", "kids", "baby", "vaccination", "fever in child"],
  },
  {
    id: "neurology",
    name: "Neurology",
    aliases: ["neuro", "brain", "nerve", "stroke"],
    floor: "5",
    building: "Tower Block",
    wing: "Tower",
    room: "T501–T520",
    phone: "+91-11-2345-1600",
    hours: "Mon–Sat 9:00 AM – 5:00 PM",
    description: "Brain, spine, and nervous system care. Stroke unit available.",
    directionsFromMain:
      "Main Entrance → walk to Tower Block (connected by skybridge on Floor 2) → elevators to Floor 5.",
    directionsFromEmergency:
      "Emergency → Main Building → skybridge → Tower Block Floor 5.",
    tags: ["headache", "migraine", "stroke", "seizure", "numbness"],
  },
  {
    id: "oncology",
    name: "Oncology",
    aliases: ["cancer", "chemo", "tumor"],
    floor: "6",
    building: "Tower Block",
    wing: "Tower",
    room: "T601–T640",
    phone: "+91-11-2345-1700",
    hours: "Mon–Sat 8:00 AM – 6:00 PM",
    description: "Cancer care, chemotherapy, radiation oncology, and supportive services.",
    directionsFromMain:
      "Main Entrance → Tower Block via skybridge → elevators to Floor 6.",
    directionsFromEmergency:
      "Emergency → Main → Tower Block Floor 6.",
    tags: ["cancer", "chemo", "tumor"],
  },
  {
    id: "gynecology",
    name: "Obstetrics & Gynecology",
    aliases: ["gynae", "gynecology", "obgyn", "maternity", "pregnancy", "labor"],
    floor: "3",
    building: "East Wing",
    wing: "East Wing",
    room: "E301–E350",
    phone: "+91-11-2345-1800",
    hours: "Mon–Sat 9:00 AM – 5:00 PM (Labor room 24/7)",
    description: "Women’s health, maternity, labor & delivery, and gynecological care.",
    directionsFromMain:
      "Main Entrance → East Wing corridor → elevators to Floor 3 → Maternity & Gynecology.",
    directionsFromEmergency:
      "Emergency → Main → East Wing Floor 3.",
    tags: ["pregnancy", "maternity", "women", "labor", "period"],
  },
  {
    id: "lab",
    name: "Pathology Lab",
    aliases: ["laboratory", "blood test", "sample", "pathology"],
    floor: "1",
    building: "Main Building",
    wing: "West",
    room: "Lab Complex",
    phone: "+91-11-2345-1300",
    hours: "Mon–Sat 7:00 AM – 7:00 PM, Sun 8:00 AM – 12:00 PM",
    description: "Blood tests, urine tests, pathology, and sample collection.",
    directionsFromMain:
      "Main Entrance → turn left → follow blue floor markings to the Lab Complex on Floor 1 West.",
    directionsFromEmergency:
      "Emergency → Main Building → Floor 1 West wing.",
    tags: ["blood test", "lab", "sample", "report"],
  },
  {
    id: "icu",
    name: "Intensive Care Unit (ICU)",
    aliases: ["intensive care", "critical care", "ccu"],
    floor: "2",
    building: "Main Building",
    wing: "Central",
    room: "ICU A & B",
    phone: "+91-11-2345-1900",
    hours: "24 hours (Visiting: 11AM–12PM & 5PM–6PM)",
    description: "Critical care for seriously ill patients. Restricted access.",
    directionsFromMain:
      "Main Entrance → central elevators → Floor 2 → follow ICU signs. Visitors must check in at the nursing station.",
    directionsFromEmergency:
      "Emergency has direct access to ICU via internal corridor.",
    tags: ["critical", "icu", "ventilator"],
  },
  {
    id: "dental",
    name: "Dental Department",
    aliases: ["dentist", "teeth", "oral"],
    floor: "1",
    building: "West Wing",
    wing: "West Wing",
    room: "W101–W110",
    phone: "+91-11-2345-1950",
    hours: "Mon–Sat 9:00 AM – 5:00 PM",
    description: "Dental check-ups, extractions, root canals, and oral surgery.",
    directionsFromMain:
      "Main Entrance → West Wing corridor (Floor 1) → Dental Department.",
    directionsFromEmergency:
      "Emergency → Main → West Wing Floor 1.",
    tags: ["teeth", "toothache", "dental", "cavity"],
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology (Eye)",
    aliases: ["eye", "vision", "ophthalmic"],
    floor: "2",
    building: "West Wing",
    wing: "West Wing",
    room: "W201–W215",
    phone: "+91-11-2345-1960",
    hours: "Mon–Sat 9:00 AM – 5:00 PM",
    description: "Eye examinations, cataract, glaucoma, and vision care.",
    directionsFromMain:
      "Main Entrance → West Wing → elevators to Floor 2 → Eye Department.",
    directionsFromEmergency:
      "Emergency → Main → West Wing Floor 2.",
    tags: ["eye", "vision", "blurry", "cataract"],
  },
  {
    id: "ent",
    name: "ENT (Ear, Nose, Throat)",
    aliases: ["ent", "ear", "nose", "throat"],
    floor: "2",
    building: "West Wing",
    wing: "West Wing",
    room: "W220–W230",
    phone: "+91-11-2345-1970",
    hours: "Mon–Sat 9:00 AM – 5:00 PM",
    description: "Ear, nose, and throat consultations and procedures.",
    directionsFromMain:
      "Main Entrance → West Wing Floor 2 → ENT clinic.",
    directionsFromEmergency:
      "Emergency → Main → West Wing Floor 2.",
    tags: ["ear", "nose", "throat", "sinus", "hearing"],
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    aliases: ["physio", "rehab", "rehabilitation"],
    floor: "1",
    building: "East Wing",
    wing: "East Wing",
    room: "E110–E125",
    phone: "+91-11-2345-1980",
    hours: "Mon–Sat 8:00 AM – 6:00 PM",
    description: "Physical therapy, rehabilitation, and post-surgery recovery programs.",
    directionsFromMain:
      "Main Entrance → East Wing corridor → Floor 1 → Physiotherapy.",
    directionsFromEmergency:
      "Emergency → Main → East Wing Floor 1.",
    tags: ["physio", "rehab", "pain", "mobility"],
  },
  {
    id: "billing",
    name: "Billing & Accounts",
    aliases: ["payment", "bill", "accounts", "cash counter"],
    floor: "Ground",
    building: "Main Building",
    wing: "Near Lobby",
    room: "Counters 1-8",
    phone: "+91-11-2345-1111",
    hours: "Mon–Sat 8:00 AM – 8:00 PM, Sun 9:00 AM – 2:00 PM",
    description: "Bill payment, insurance, and discharge formalities.",
    directionsFromMain:
      "Main Entrance → information desk → Billing counters are directly behind the desk.",
    directionsFromEmergency:
      "Emergency has its own billing counter for ER patients.",
    tags: ["bill", "payment", "insurance", "discharge"],
  },
];

export function getDepartmentsContext(): string {
  return departments
    .map(
      (d) =>
        `- ${d.name} | Building: ${d.building} | Floor: ${d.floor} | Room: ${d.room} | Phone: ${d.phone} | Hours: ${d.hours} | ${d.description} | Directions from Main: ${d.directionsFromMain}`
    )
    .join("\n");
}

export function recommendDepartments(query: string, limit = 3): Department[] {
  const q = query.toLowerCase();
  const scored = departments.map((d) => {
    let score = 0;
    if (d.name.toLowerCase().includes(q)) score += 10;
    d.aliases.forEach((a) => {
      if (q.includes(a)) score += 8;
    });
    d.tags.forEach((t) => {
      if (q.includes(t)) score += 5;
    });
    if (d.description.toLowerCase().includes(q)) score += 2;
    return { dept: d, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.dept);
}
