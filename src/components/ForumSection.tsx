import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { MessageSquare, ThumbsUp, Eye, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const forumTopics = [
  {
    id: 1,
    title: "Legal implications of commercial lunar missions?",
    author: "Sarah Chen",
    authorAvatar: "SC",
    authorImage: "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTUzMzkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Moon Law",
    replies: 24,
    likes: 45,
    views: 892,
    timeAgo: "2 hours ago",
    trending: true,
  },
  {
    id: 2,
    title: "Space debris liability: Who pays for collisions?",
    author: "James Wilson",
    authorAvatar: "JW",
    authorImage: "https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTUzMzkxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Liability",
    replies: 18,
    likes: 32,
    views: 654,
    timeAgo: "5 hours ago",
    trending: true,
  },
  {
    id: 3,
    title: "Analysis of the Artemis Accords framework",
    author: "Dr. Maria Rodriguez",
    authorAvatar: "MR",
    authorImage: "https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1OTUzNDE5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "International",
    replies: 56,
    likes: 89,
    views: 1432,
    timeAgo: "1 day ago",
    trending: false,
  },
  {
    id: 4,
    title: "National space licensing requirements comparison",
    author: "Alex Kumar",
    authorAvatar: "AK",
    authorImage: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTU4NzQzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "National Law",
    replies: 31,
    likes: 67,
    views: 1108,
    timeAgo: "2 days ago",
    trending: false,
  },
  {
    id: 5,
    title: "Space tourism regulations: Current state",
    author: "Emma Thompson",
    authorAvatar: "ET",
    authorImage: "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTUzMzkxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Commercial",
    replies: 42,
    likes: 78,
    views: 1256,
    timeAgo: "3 days ago",
    trending: false,
  },
  {
    id: 6,
    title: "Satellite frequency allocation disputes",
    author: "Michael Park",
    authorAvatar: "MP",
    authorImage: "https://images.unsplash.com/photo-1719257751404-1dea075324bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbnxlbnwxfHx8fDE3NTk1MTQ3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Communications",
    replies: 15,
    likes: 28,
    views: 567,
    timeAgo: "4 days ago",
    trending: false,
  },
];

export function ForumSection() {
  return (
    <section id="forum" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Community Forum
          </h2>
          <p className="text-lg text-muted-foreground">
            Join discussions with space law professionals and enthusiasts
          </p>
        </div>

        <Tabs defaultValue="trending" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="trending" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="popular">Most Popular</TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="space-y-4">
            {forumTopics.map((topic) => (
              <Card 
                key={topic.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={topic.authorImage} alt={topic.author} />
                        <AvatarFallback>{topic.authorAvatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{topic.category}</Badge>
                          {topic.trending && (
                            <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl mb-2 hover:text-blue-600 transition-colors">
                          {topic.title}
                        </CardTitle>
                        <CardDescription>
                          by {topic.author} • {topic.timeAgo}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>{topic.replies} replies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{topic.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      <span>{topic.views} views</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="recent" className="space-y-4">
            {[...forumTopics].reverse().map((topic) => (
              <Card 
                key={topic.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={topic.authorImage} alt={topic.author} />
                        <AvatarFallback>{topic.authorAvatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <Badge variant="outline" className="mb-2">{topic.category}</Badge>
                        <CardTitle className="text-xl mb-2 hover:text-blue-600 transition-colors">
                          {topic.title}
                        </CardTitle>
                        <CardDescription>
                          by {topic.author} • {topic.timeAgo}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>{topic.replies} replies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{topic.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      <span>{topic.views} views</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="popular" className="space-y-4">
            {[...forumTopics].sort((a, b) => b.likes - a.likes).map((topic) => (
              <Card 
                key={topic.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={topic.authorImage} alt={topic.author} />
                        <AvatarFallback>{topic.authorAvatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <Badge variant="outline" className="mb-2">{topic.category}</Badge>
                        <CardTitle className="text-xl mb-2 hover:text-blue-600 transition-colors">
                          {topic.title}
                        </CardTitle>
                        <CardDescription>
                          by {topic.author} • {topic.timeAgo}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>{topic.replies} replies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{topic.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      <span>{topic.views} views</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        <div className="mt-8 text-center">
          <Button size="lg">Start a New Discussion</Button>
        </div>
      </div>
    </section>
  );
}
