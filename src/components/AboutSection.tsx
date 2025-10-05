import { Card, CardContent, CardDescription, CardHeader } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Twitter, Linkedin, Mail, MapPin, CheckCircle2, Award, MessageCircle, BookOpen } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Dr. Maria Rodriguez",
    title: "Space Law Expert",
    location: "Washington, D.C.",
    bio: "International space law specialist with focus on Artemis Accords and lunar resource rights. Published author and consultant.",
    image: "https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1OTUzNDE5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    initials: "MR",
    verified: true,
    stats: {
      followers: 12500,
      contributions: 234,
      posts: 89
    },
    expertise: ["International Law", "Artemis Accords", "Resource Rights"],
    social: {
      twitter: true,
      linkedin: true,
      email: true
    }
  },
  {
    id: 2,
    name: "James Wilson",
    title: "Aerospace Attorney",
    location: "London, UK",
    bio: "Specializing in commercial space ventures and satellite liability law. Advising startups and established companies.",
    image: "https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTUzMzkxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    initials: "JW",
    verified: true,
    stats: {
      followers: 9800,
      contributions: 156,
      posts: 67
    },
    expertise: ["Commercial Space", "Liability Law", "Regulatory"],
    social: {
      twitter: true,
      linkedin: true,
      email: true
    }
  },
  {
    id: 3,
    name: "Sarah Chen",
    title: "Policy Researcher",
    location: "Singapore",
    bio: "Research focus on Asia-Pacific space policy and international cooperation frameworks for sustainable space activities.",
    image: "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTUzMzkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    initials: "SC",
    verified: true,
    stats: {
      followers: 8200,
      contributions: 198,
      posts: 54
    },
    expertise: ["Space Policy", "APAC Region", "Sustainability"],
    social: {
      twitter: true,
      linkedin: true,
      email: true
    }
  },
  {
    id: 4,
    name: "Alex Kumar",
    title: "Legal Analyst",
    location: "Bangalore, India",
    bio: "Comparative analysis of national space legislation worldwide. Contributing to harmonization of space law frameworks.",
    image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTU4NzQzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    initials: "AK",
    verified: true,
    stats: {
      followers: 6500,
      contributions: 142,
      posts: 41
    },
    expertise: ["National Law", "Comparative Law", "Licensing"],
    social: {
      twitter: true,
      linkedin: true,
      email: true
    }
  },
  {
    id: 5,
    name: "Emma Thompson",
    title: "Space Commerce Counsel",
    location: "New York, USA",
    bio: "Legal advisor for space tourism and commercial orbital facilities. Passionate about democratizing space access.",
    image: "https://images.unsplash.com/photo-1607988795674-7aabddad6ec0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbnRpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk2MzI3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    initials: "ET",
    verified: true,
    stats: {
      followers: 11200,
      contributions: 187,
      posts: 73
    },
    expertise: ["Space Tourism", "Commercial Law", "Innovation"],
    social: {
      twitter: true,
      linkedin: true,
      email: true
    }
  },
  {
    id: 6,
    name: "Michael Park",
    title: "Telecommunications Attorney",
    location: "Seoul, South Korea",
    bio: "Expert in satellite communications law and spectrum allocation. Active in ITU working groups and policy development.",
    image: "https://images.unsplash.com/photo-1719257751404-1dea075324bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbnxlbnwxfHx8fDE3NTk1MTQ3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    initials: "MP",
    verified: true,
    stats: {
      followers: 7300,
      contributions: 163,
      posts: 58
    },
    expertise: ["Telecommunications", "ITU Regulations", "Spectrum"],
    social: {
      twitter: true,
      linkedin: true,
      email: true
    }
  }
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Meet Our Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with leading space law professionals, researchers, and enthusiasts from around the world
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {teamMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-200">
              <CardHeader className="pb-4">
                {/* Profile Header */}
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <Avatar className="h-16 w-16 ring-2 ring-blue-100">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                    {member.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1">
                        <CheckCircle2 className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold truncate">{member.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{member.title}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{member.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Bio */}
                <CardDescription className="text-sm line-clamp-3">
                  {member.bio}
                </CardDescription>

                {/* Stats */}
                <div className="flex items-center justify-between text-center pt-4 border-t">
                  <div>
                    <div className="text-sm font-semibold">{member.stats.followers.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Followers</div>
                  </div>
                  <div className="w-px h-8 bg-border"></div>
                  <div>
                    <div className="text-sm font-semibold">{member.stats.contributions}</div>
                    <div className="text-xs text-muted-foreground">Articles</div>
                  </div>
                  <div className="w-px h-8 bg-border"></div>
                  <div>
                    <div className="text-sm font-semibold">{member.stats.posts}</div>
                    <div className="text-xs text-muted-foreground">Posts</div>
                  </div>
                </div>

                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex gap-2">
                    {member.social.twitter && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.linkedin && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.email && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Mail className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <Button size="sm" variant="outline">
                    Follow
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <Card className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 mb-4">
              <Award className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-semibold mb-1">50K+</div>
            <div className="text-sm text-muted-foreground">Active Members</div>
          </Card>

          <Card className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-600 mb-4">
              <MessageCircle className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-semibold mb-1">15K+</div>
            <div className="text-sm text-muted-foreground">Discussions</div>
          </Card>

          <Card className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-600 mb-4">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-semibold mb-1">2.3K+</div>
            <div className="text-sm text-muted-foreground">Resources</div>
          </Card>

          <Card className="text-center p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-600 mb-4">
              <CheckCircle2 className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-semibold mb-1">180+</div>
            <div className="text-sm text-muted-foreground">Countries</div>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <h3 className="text-2xl mb-4">Join Our Global Community</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Connect with experts, share knowledge, and stay updated on the latest developments in space law
          </p>
          <Button size="lg" className="gap-2">
            Become a Member
          </Button>
        </div>
      </div>
    </section>
  );
}
