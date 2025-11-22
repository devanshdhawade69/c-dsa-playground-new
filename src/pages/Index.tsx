import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, ListOrdered, Link2, GitBranch, ArrowUpDown, Search, Code2, Sparkles } from "lucide-react";

const topics = [
  {
    title: "Stack",
    description: "LIFO data structure with push, pop operations",
    icon: Layers,
    path: "/stack",
    color: "from-primary to-secondary",
  },
  {
    title: "Queue",
    description: "FIFO data structure with enqueue, dequeue operations",
    icon: ListOrdered,
    path: "/queue",
    color: "from-secondary to-accent",
  },
  {
    title: "Linked List",
    description: "Dynamic linear data structure with nodes",
    icon: Link2,
    path: "/linked-list",
    color: "from-accent to-primary",
  },
  {
    title: "Doubly Linked List",
    description: "Bidirectional linked structure",
    icon: GitBranch,
    path: "/doubly-linked-list",
    color: "from-primary to-accent",
  },
  {
    title: "Sorting Algorithms",
    description: "Bubble, Insertion, Selection, Quick, Merge Sort",
    icon: ArrowUpDown,
    path: "/sorting",
    color: "from-secondary to-primary",
  },
  {
    title: "Searching Algorithms",
    description: "Linear and Binary Search implementations",
    icon: Search,
    path: "/searching",
    color: "from-accent to-secondary",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <header className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Interactive Learning Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              DSA Visualizer
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Master Data Structures & Algorithms with
              <span className="text-primary font-semibold"> interactive visualizations </span>
              and real
              <span className="text-accent font-semibold"> C code examples</span>
            </p>

            <div className="flex items-center justify-center gap-4 pt-4">
              <Button size="lg" className="bg-gradient-primary hover:shadow-glow-primary transition-all duration-300">
                <Code2 className="mr-2 h-5 w-5" />
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10" asChild>
                <Link to="#about">Learn More</Link>
              </Button>
            </div>
          </div>
        </header>

        {/* Topics Grid */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <Link key={topic.path} to={topic.path}>
                <Card 
                  className="group hover:scale-105 transition-all duration-300 cursor-pointer border-border/50 hover:border-primary/50 hover:shadow-glow-primary bg-card/50 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${topic.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <topic.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-foreground group-hover:text-primary transition-colors">
                      {topic.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {topic.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      Explore →
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container mx-auto px-4 py-16">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-3xl text-center bg-gradient-accent bg-clip-text text-transparent">
                About This Project
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground text-center max-w-3xl mx-auto">
              <p className="text-lg">
                DSA Visualizer is an educational platform designed to help students understand 
                Data Structures and Algorithms through interactive visualizations.
              </p>
              <p>
                Each topic includes real-time animations showing how operations work, 
                complete C code implementations, complexity analysis, and interactive controls 
                to experiment with different scenarios.
              </p>
              <p className="text-primary font-medium">
                Built for the Data Structures and Algorithms course - Making DSA concepts visual and engaging!
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 mt-16 border-t border-border/50">
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              Created by <span className="text-primary font-semibold">Devansh Dhawade</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Academic Project - Data Structures & Algorithms (C Language)
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
