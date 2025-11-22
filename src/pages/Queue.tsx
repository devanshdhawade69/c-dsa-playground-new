import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, Terminal, Code2, Zap } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Queue = () => {
  const [queue, setQueue] = useState<number[]>([]);
  const [input, setInput] = useState("");
  const [console, setConsole] = useState<string[]>(["Queue initialized"]);
  const [animating, setAnimating] = useState(false);

  const addToConsole = (message: string) => {
    setConsole(prev => [...prev, `> ${message}`]);
  };

  const handleEnqueue = () => {
    if (animating) return;
    const value = parseInt(input);
    if (isNaN(value)) {
      toast({ title: "Invalid Input", description: "Please enter a number", variant: "destructive" });
      return;
    }
    if (queue.length >= 10) {
      addToConsole("Queue is full!");
      toast({ title: "Queue Full", description: "Maximum capacity reached", variant: "destructive" });
      return;
    }
    setAnimating(true);
    setQueue([...queue, value]);
    addToConsole(`Enqueued: ${value}`);
    setInput("");
    setTimeout(() => setAnimating(false), 300);
  };

  const handleDequeue = () => {
    if (animating) return;
    if (queue.length === 0) {
      addToConsole("Queue Underflow!");
      toast({ title: "Queue Empty", description: "No elements to dequeue", variant: "destructive" });
      return;
    }
    setAnimating(true);
    const value = queue[0];
    setQueue(queue.slice(1));
    addToConsole(`Dequeued: ${value}`);
    setTimeout(() => setAnimating(false), 300);
  };

  const handlePeek = () => {
    if (queue.length === 0) {
      addToConsole("Queue is empty!");
      toast({ title: "Queue Empty", description: "No elements to peek", variant: "destructive" });
      return;
    }
    addToConsole(`Front element: ${queue[0]}`);
    toast({ title: "Peek", description: `Front: ${queue[0]}` });
  };

  const handleReset = () => {
    setQueue([]);
    setConsole(["Queue reset"]);
    setInput("");
  };

  const cCode = `// Queue Implementation in C
#define MAX 100

typedef struct {
    int items[MAX];
    int front;
    int rear;
} Queue;

void initQueue(Queue* q) {
    q->front = -1;
    q->rear = -1;
}

int isFull(Queue* q) {
    return q->rear == MAX - 1;
}

int isEmpty(Queue* q) {
    return q->front == -1;
}

void enqueue(Queue* q, int value) {
    if (isFull(q)) {
        printf("Queue Overflow\\n");
        return;
    }
    if (q->front == -1) 
        q->front = 0;
    q->rear++;
    q->items[q->rear] = value;
    printf("Enqueued: %d\\n", value);
}

int dequeue(Queue* q) {
    if (isEmpty(q)) {
        printf("Queue Underflow\\n");
        return -1;
    }
    int value = q->items[q->front];
    if (q->front >= q->rear) {
        q->front = -1;
        q->rear = -1;
    } else {
        q->front++;
    }
    return value;
}

int peek(Queue* q) {
    if (isEmpty(q)) {
        printf("Queue is empty\\n");
        return -1;
    }
    return q->items[q->front];
}`;

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
      
      <div className="relative z-10">
        <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Queue Visualizer
            </h1>
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Visualizer */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    Queue Visualization (FIFO)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 flex items-center gap-2">
                    <Input
                      type="number"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Enter value"
                      className="max-w-[200px]"
                      onKeyPress={(e) => e.key === "Enter" && handleEnqueue()}
                    />
                    <Button onClick={handleEnqueue} disabled={animating}>Enqueue</Button>
                    <Button onClick={handleDequeue} variant="destructive" disabled={animating}>Dequeue</Button>
                    <Button onClick={handlePeek} variant="outline">Peek</Button>
                    <Button onClick={handleReset} variant="secondary">Reset</Button>
                  </div>

                  <div className="relative min-h-[200px] bg-muted/30 rounded-lg p-8 flex items-center overflow-x-auto">
                    {queue.length === 0 ? (
                      <div className="w-full text-center text-muted-foreground">
                        Queue is empty
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-primary font-mono mr-2">FRONT →</span>
                        {queue.map((value, index) => (
                          <div
                            key={index}
                            className="w-20 h-20 bg-primary/20 border-2 border-primary rounded-lg flex items-center justify-center text-2xl font-bold text-primary animate-fade-in shadow-glow"
                          >
                            {value}
                          </div>
                        ))}
                        <span className="text-xs text-primary font-mono ml-2">← REAR</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 text-sm text-muted-foreground">
                    <p>Size: {queue.length} / 10</p>
                  </div>
                </CardContent>
              </Card>

              {/* Console */}
              <Card className="border-accent/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-accent">
                    <Terminal className="w-5 h-5" />
                    Console Output
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black/50 rounded-lg p-4 h-32 overflow-y-auto font-mono text-sm text-green-400">
                    {console.map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              <Card className="border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-cyan-400">
                    <Code2 className="w-5 h-5" />
                    C Implementation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black/50 rounded-lg p-4 h-[400px] overflow-y-auto">
                    <pre className="text-xs text-cyan-300 font-mono whitespace-pre-wrap">
                      {cCode}
                    </pre>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-400">
                    <Zap className="w-5 h-5" />
                    Complexity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Enqueue:</p>
                    <p className="text-primary font-mono">Time: O(1), Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Dequeue:</p>
                    <p className="text-primary font-mono">Time: O(1), Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Peek:</p>
                    <p className="text-primary font-mono">Time: O(1), Space: O(1)</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Queue;
