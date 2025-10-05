import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const newsItems = [
  {
    id: 1,
    title: "New EU Space Law Regulations Take Effect",
    excerpt: "European Union implements comprehensive framework for commercial space activities and satellite operations.",
    category: "Regulatory",
    date: "October 2, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1597120081843-631bddc57076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHNhdGVsbGl0ZSUyMG9yYml0fGVufDF8fHx8MTc1OTYzMjU4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "International Moon Mining Agreement Proposed",
    excerpt: "Coalition of space-faring nations drafts new treaty addressing lunar resource extraction and property rights.",
    category: "International",
    date: "September 28, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1657637760839-772d81f3e334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwc3VyZmFjZSUyMGx1bmFyfGVufDF8fHx8MTc1OTYzMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    title: "Space Debris Mitigation Standards Updated",
    excerpt: "UN Committee adopts stricter guidelines for satellite end-of-life disposal and collision avoidance.",
    category: "Environmental",
    date: "September 25, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1597120081843-631bddc57076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHNhdGVsbGl0ZSUyMG9yYml0fGVufDF8fHx8MTc1OTYzMjU4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    title: "Private Space Station Legal Framework Announced",
    excerpt: "First comprehensive legal guidelines for commercial space stations and orbital facilities released.",
    category: "Commercial",
    date: "September 22, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1614314007212-0257d6e2f7d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcm5hdGlvbmFsJTIwc3BhY2UlMjBzdGF0aW9ufGVufDF8fHx8MTc1OTU3NDk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const categoryColors: Record<string, string> = {
  Regulatory: "bg-blue-100 text-blue-700",
  International: "bg-purple-100 text-purple-700",
  Environmental: "bg-green-100 text-green-700",
  Commercial: "bg-orange-100 text-orange-700",
};

export function NewsSection() {
  return (
    <section id="news" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl mb-4">
              Latest Space Law News
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay informed about developments in space legislation worldwide
            </p>
          </div>
          <Button variant="ghost" className="hidden md:flex gap-2">
            View All <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {newsItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-200 relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={categoryColors[item.category] || ""}>
                    {item.category}
                  </Badge>
                  <span className="text-sm text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">{item.readTime}</span>
                </div>
                <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                  {item.title}
                </CardTitle>
                <CardDescription>{item.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{item.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="gap-2">
            View All News <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
