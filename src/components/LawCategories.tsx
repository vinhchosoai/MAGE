import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { 
  Globe, 
  Rocket, 
  Scale, 
  FileText, 
  Shield, 
  Building, 
  Users,
  Satellite,
  ChevronRight,
  BookOpen,
  Calendar,
  Gavel
} from "lucide-react";

const categories = [
  {
    id: 1,
    title: "International Space Treaties",
    description: "Outer Space Treaty, Moon Agreement, and more",
    icon: Globe,
    count: 45,
    color: "bg-blue-50 text-blue-600",
    insights: {
      keyTreaties: [
        { name: "Outer Space Treaty (1967)", detail: "Foundation of international space law - establishes space as province of all mankind" },
        { name: "Rescue Agreement (1968)", detail: "Requires assistance to astronauts in distress and return of space objects" },
        { name: "Liability Convention (1972)", detail: "Establishes liability framework for damage caused by space objects" },
        { name: "Registration Convention (1975)", detail: "Requires registration of space objects with UN" },
        { name: "Moon Agreement (1979)", detail: "Governs activities on Moon and celestial bodies - limited ratification" }
      ],
      keyProvisions: [
        "Space shall be free for exploration by all states",
        "No national appropriation of outer space or celestial bodies",
        "Prohibition of weapons of mass destruction in space",
        "States bear international responsibility for space activities"
      ],
      recentDevelopments: "Artemis Accords (2020) - Bilateral agreements implementing OST principles for lunar exploration"
    }
  },
  {
    id: 2,
    title: "National Space Legislation",
    description: "Country-specific space laws and regulations",
    icon: Building,
    count: 128,
    color: "bg-purple-50 text-purple-600",
    insights: {
      keyTreaties: [
        { name: "US Commercial Space Launch Act (1984, amended 2015)", detail: "Regulates commercial launch activities and promotes US space commerce" },
        { name: "UK Outer Space Act (1986, updated 2018)", detail: "Licenses and supervises UK space activities" },
        { name: "Luxembourg Space Resources Law (2017)", detail: "First European law on space resource ownership rights" },
        { name: "UAE Space Law (2019)", detail: "Comprehensive framework for space activities in the Middle East" },
        { name: "Japan Space Activities Act (2016)", detail: "Regulates satellite operations and launch services" }
      ],
      keyProvisions: [
        "Licensing requirements for launch and satellite operations",
        "Authorization and continuous supervision obligations",
        "Insurance and liability requirements",
        "Export control compliance for space technology"
      ],
      recentDevelopments: "Over 30 countries now have national space legislation, with increasing focus on commercial activities"
    }
  },
  {
    id: 3,
    title: "Space Commerce & Property",
    description: "Commercial activities and resource rights",
    icon: Scale,
    count: 67,
    color: "bg-green-50 text-green-600",
    insights: {
      keyTreaties: [
        { name: "US SPACE Act (2015)", detail: "Allows US citizens to own asteroid resources extracted from space" },
        { name: "Luxembourg Space Resources Law (2017)", detail: "Grants property rights to space resources" },
        { name: "UAE Space Resources Law (2021)", detail: "Framework for space mining activities" },
        { name: "Japan Space Resources Act (2021)", detail: "Regulates space resource exploration and extraction" },
        { name: "Artemis Accords Resource Provisions", detail: "Establishes 'safety zones' around extraction operations" }
      ],
      keyProvisions: [
        "Right to commercial exploitation of space resources",
        "Non-appropriation principle vs resource ownership debate",
        "Safety zones and deconfliction requirements",
        "Benefit-sharing considerations for developing nations"
      ],
      recentDevelopments: "Growing commercial space economy projected to reach $1 trillion by 2040"
    }
  },
  {
    id: 4,
    title: "Liability & Insurance",
    description: "Space object liability and insurance frameworks",
    icon: Shield,
    count: 52,
    color: "bg-orange-50 text-orange-600",
    insights: {
      keyTreaties: [
        { name: "Liability Convention (1972)", detail: "Establishes absolute liability for surface damage, fault-based for space collisions" },
        { name: "FAA Third-Party Liability Requirements (US)", detail: "Mandates insurance coverage for launch operations" },
        { name: "ESA Liability Convention", detail: "Governs liability among ESA member states" },
        { name: "IADC Space Debris Mitigation Guidelines", detail: "Voluntary standards to reduce collision risks" }
      ],
      keyProvisions: [
        "Launching State bears absolute liability for surface damage",
        "Fault-based liability for collisions in space",
        "Joint and several liability for collaborating states",
        "Minimum insurance requirements for commercial launches"
      ],
      recentDevelopments: "Increasing focus on debris collision liability and mega-constellation insurance challenges"
    }
  },
  {
    id: 5,
    title: "Launch & Operations",
    description: "Launch licensing and operational regulations",
    icon: Rocket,
    count: 89,
    color: "bg-red-50 text-red-600",
    insights: {
      keyTreaties: [
        { name: "US Commercial Space Launch Act", detail: "Establishes FAA/AST licensing regime for launches" },
        { name: "European Code of Conduct for Space Debris", detail: "Best practices for sustainable launch operations" },
        { name: "Range Safety Requirements (RCC 319)", detail: "Flight safety standards for launch operations" },
        { name: "ITAR and Export Controls", detail: "Regulates launch technology transfer and foreign participation" },
        { name: "Spaceport Licensing Frameworks", detail: "Regulations for commercial spaceport operations" }
      ],
      keyProvisions: [
        "Pre-launch authorization and licensing requirements",
        "Environmental impact assessments",
        "Range safety and public safety standards",
        "Payload review and approval processes",
        "Continuous monitoring and supervision obligations"
      ],
      recentDevelopments: "Streamlined licensing processes to support increased commercial launch cadence (180+ launches in 2024)"
    }
  },
  {
    id: 6,
    title: "Satellite Communications",
    description: "Frequency allocation and satellite regulations",
    icon: Satellite,
    count: 73,
    color: "bg-indigo-50 text-indigo-600",
    insights: {
      keyTreaties: [
        { name: "ITU Radio Regulations", detail: "International frequency allocation and coordination framework" },
        { name: "FCC Spectrum Allocation Rules (US)", detail: "Domestic frequency licensing and orbital slot assignment" },
        { name: "WRC Decisions", detail: "World Radiocommunication Conference spectrum allocations" },
        { name: "Orbit/Spectrum Resource Procedures", detail: "ITU coordination for geostationary and non-geostationary satellites" },
        { name: "Inter-Agency Space Debris Committee Guidelines", detail: "Technical standards for satellite end-of-life disposal" }
      ],
      keyProvisions: [
        "Frequency coordination and interference prevention",
        "Orbital slot allocation and registration",
        "'First-come, first-served' with equitable access principles",
        "Satellite licensing and operational requirements",
        "End-of-life disposal and deorbiting obligations"
      ],
      recentDevelopments: "Mega-constellations (Starlink, OneWeb, Kuiper) creating new regulatory challenges with thousands of satellites"
    }
  },
  {
    id: 7,
    title: "Space Debris & Environment",
    description: "Orbital debris mitigation and sustainability",
    icon: FileText,
    count: 41,
    color: "bg-teal-50 text-teal-600",
    insights: {
      keyTreaties: [
        { name: "UN Space Debris Mitigation Guidelines (2007)", detail: "Voluntary standards for debris reduction" },
        { name: "IADC Space Debris Mitigation Guidelines", detail: "Technical best practices for debris mitigation" },
        { name: "ISO 24113 Standard", detail: "International standard for debris mitigation requirements" },
        { name: "FCC 5-Year Deorbit Rule (2022)", detail: "Requires satellites to deorbit within 5 years post-mission" },
        { name: "ESA Space Debris Policy", detail: "Zero debris approach by 2030" }
      ],
      keyProvisions: [
        "Post-mission disposal requirements (25-year rule being updated to 5 years)",
        "Passivation of spacecraft at end-of-life",
        "Collision avoidance maneuvers and conjunction assessments",
        "Design for demise and reduced debris generation",
        "Active debris removal considerations"
      ],
      recentDevelopments: "Over 34,000 tracked debris objects; active debris removal missions planned for 2025-2026"
    }
  },
  {
    id: 8,
    title: "Human Spaceflight",
    description: "Astronaut safety and crew regulations",
    icon: Users,
    count: 38,
    color: "bg-pink-50 text-pink-600",
    insights: {
      keyTreaties: [
        { name: "Rescue Agreement (1968)", detail: "Requires assistance and safe return of astronauts in distress" },
        { name: "NASA Human Spaceflight Safety Standards", detail: "Comprehensive crew safety requirements" },
        { name: "FAA Commercial Spaceflight Regulations", detail: "Informed consent requirements for space tourists" },
        { name: "Medical Standards for Spaceflight", detail: "Health and fitness criteria for astronauts" },
        { name: "International Space Station Agreements", detail: "Jurisdiction and crew safety protocols" }
      ],
      keyProvisions: [
        "Astronauts as 'envoys of mankind' requiring assistance",
        "Informed consent for commercial spaceflight participants",
        "Medical and psychological fitness standards",
        "Emergency response and rescue capabilities",
        "Crew training and qualification requirements"
      ],
      recentDevelopments: "Commercial space tourism launches (Blue Origin, Virgin Galactic, SpaceX) creating new regulatory frameworks"
    }
  },
];

export function LawCategories() {
  return (
    <section id="laws" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Browse Law Categories
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore comprehensive space law resources organized by topic
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id} 
                className="hover:shadow-lg transition-shadow group"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                      <div className="mt-3">
                        <Badge variant="secondary">{category.count} documents</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="insights" className="border-none">
                      <AccordionTrigger className="text-sm hover:no-underline py-2">
                        <span className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4" />
                          View Key Laws & Insights
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4 pt-4">
                        {/* Key Treaties/Laws */}
                        <div>
                          <h4 className="flex items-center gap-2 mb-3 text-sm">
                            <Gavel className="h-4 w-4 text-muted-foreground" />
                            Key Laws & Treaties
                          </h4>
                          <div className="space-y-3">
                            {category.insights.keyTreaties.map((treaty, index) => (
                              <div key={index} className="pl-6 border-l-2 border-muted">
                                <div className="flex items-start gap-2">
                                  <ChevronRight className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                                  <div>
                                    <p className="text-sm mb-1">{treaty.name}</p>
                                    <p className="text-xs text-muted-foreground">{treaty.detail}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Key Provisions */}
                        <div>
                          <h4 className="flex items-center gap-2 mb-3 text-sm">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            Key Provisions
                          </h4>
                          <ul className="space-y-2 pl-6">
                            {category.insights.keyProvisions.map((provision, index) => (
                              <li key={index} className="text-sm text-muted-foreground list-disc">
                                {provision}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Recent Developments */}
                        <div>
                          <h4 className="flex items-center gap-2 mb-3 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            Recent Developments
                          </h4>
                          <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                            <p className="text-sm text-blue-900">
                              {category.insights.recentDevelopments}
                            </p>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
