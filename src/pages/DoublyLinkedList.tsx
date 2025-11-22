import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, Terminal, Code2, Zap, ArrowLeftRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Node {
  value: number;
  id: number;
}

const DoublyLinkedList = () => {
  const [list, setList] = useState<Node[]>([]);
  const [input, setInput] = useState("");
  const [deleteInput, setDeleteInput] = useState("");
  const [console, setConsole] = useState<string[]>(["Doubly Linked List initialized"]);
  const [animating, setAnimating] = useState(false);
  const [nextId, setNextId] = useState(0);

  const addToConsole = (message: string) => {
    setConsole(prev => [...prev, `> ${message}`]);
  };

  const handleInsertHead = () => {
    if (animating) return;
    const value = parseInt(input);
    if (isNaN(value)) {
      toast({ title: "Invalid Input", description: "Please enter a number", variant: "destructive" });
      return;
    }
    setAnimating(true);
    setList([{ value, id: nextId }, ...list]);
    setNextId(nextId + 1);
    addToConsole(`Inserted ${value} at head`);
    setInput("");
    setTimeout(() => setAnimating(false), 300);
  };

  const handleInsertTail = () => {
    if (animating) return;
    const value = parseInt(input);
    if (isNaN(value)) {
      toast({ title: "Invalid Input", description: "Please enter a number", variant: "destructive" });
      return;
    }
    setAnimating(true);
    setList([...list, { value, id: nextId }]);
    setNextId(nextId + 1);
    addToConsole(`Inserted ${value} at tail`);
    setInput("");
    setTimeout(() => setAnimating(false), 300);
  };

  const handleDelete = () => {
    if (animating) return;
    const value = parseInt(deleteInput);
    if (isNaN(value)) {
      toast({ title: "Invalid Input", description: "Please enter a number", variant: "destructive" });
      return;
    }
    const index = list.findIndex(node => node.value === value);
    if (index === -1) {
      addToConsole(`Element ${value} not found`);
      toast({ title: "Not Found", description: `${value} is not in the list`, variant: "destructive" });
      return;
    }
    setAnimating(true);
    setList(list.filter(node => node.value !== value));
    addToConsole(`Deleted ${value} from list`);
    setDeleteInput("");
    setTimeout(() => setAnimating(false), 300);
  };

  const handleTraverseForward = () => {
    if (list.length === 0) {
      addToConsole("List is empty");
      return;
    }
    const values = list.map(node => node.value).join(" ⇄ ");
    addToConsole(`Forward: NULL ⇄ ${values} ⇄ NULL`);
    toast({ title: "Forward Traversal", description: `${list.length} nodes` });
  };

  const handleTraverseBackward = () => {
    if (list.length === 0) {
      addToConsole("List is empty");
      return;
    }
    const values = [...list].reverse().map(node => node.value).join(" ⇄ ");
    addToConsole(`Backward: NULL ⇄ ${values} ⇄ NULL`);
    toast({ title: "Backward Traversal", description: `${list.length} nodes` });
  };

  const handleReset = () => {
    setList([]);
    setConsole(["Doubly Linked List reset"]);
    setInput("");
    setDeleteInput("");
    setNextId(0);
  };

  const cCode = `// Doubly Linked List in C
typedef struct Node {
    int data;
    struct Node* next;
    struct Node* prev;
} Node;

Node* head = NULL;

void insertAtHead(int value) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->data = value;
    newNode->prev = NULL;
    newNode->next = head;
    
    if (head != NULL) head->prev = newNode;
    head = newNode;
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
              Doubly Linked List Visualizer
            </h1>
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Interactive Doubly Linked List</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Value" className="max-w-[150px]" onKeyDown={(e) => e.key === 'Enter' && handleInsertTail()} />
                  <Button onClick={handleInsertHead}>Insert Head</Button>
                  <Button onClick={handleInsertTail}>Insert Tail</Button>
                  <Input value={deleteInput} onChange={(e) => setDeleteInput(e.target.value)} placeholder="Delete value" className="max-w-[150px]" onKeyDown={(e) => e.key === 'Enter' && handleDelete()} />
                  <Button onClick={handleDelete} variant="destructive">Delete</Button>
                  <Button onClick={handleTraverseForward} variant="secondary">Traverse →</Button>
                  <Button onClick={handleTraverseBackward} variant="secondary">← Traverse</Button>
                  <Button onClick={handleReset} variant="outline">Reset</Button>
                </div>
                <div className="min-h-[200px] bg-muted/30 rounded-lg p-6 flex items-center overflow-x-auto">
                  {list.length === 0 ? (
                    <p className="text-muted-foreground">List is empty</p>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground text-sm">NULL</span>
                      {list.map((node, i) => (
                        <div key={node.id} className="flex items-center gap-3">
                          <ArrowLeftRight className="w-4 h-4 text-primary/50" />
                          <div className="w-20 h-20 bg-primary/20 border-2 border-primary rounded-lg flex items-center justify-center text-xl font-bold animate-fade-in">
                            {node.value}
                          </div>
                          {i === list.length - 1 && <ArrowLeftRight className="w-4 h-4 text-primary/50" />}
                        </div>
                      ))}
                      <span className="text-muted-foreground text-sm">NULL</span>
                    </div>
                  )}
                </div>
                
                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Terminal className="w-4 h-4" />
                      Console Output
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-32 overflow-y-auto font-mono text-xs space-y-1 bg-background/50 rounded p-3">
                      {console.map((log, i) => (
                        <div key={i} className="text-primary/80">{log}</div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    C Implementation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="text-xs bg-background/50 p-4 rounded overflow-x-auto">
                    <code className="text-primary/90">{cCode}</code>
                  </pre>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Complexity Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Insert at Head/Tail</p>
                    <p className="text-sm font-mono">Time: O(1) | Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Delete</p>
                    <p className="text-sm font-mono">Time: O(n) | Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Traverse</p>
                    <p className="text-sm font-mono">Time: O(n) | Space: O(1)</p>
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

export default DoublyLinkedList;
