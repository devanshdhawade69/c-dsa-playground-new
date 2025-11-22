import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, Terminal, Code2, Zap, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Node {
  value: number;
  id: number;
}

const LinkedList = () => {
  const [list, setList] = useState<Node[]>([]);
  const [input, setInput] = useState("");
  const [deleteInput, setDeleteInput] = useState("");
  const [console, setConsole] = useState<string[]>(["Linked List initialized"]);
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

  const handleTraverse = () => {
    if (list.length === 0) {
      addToConsole("List is empty");
      return;
    }
    const values = list.map(node => node.value).join(" -> ");
    addToConsole(`Traversal: ${values} -> NULL`);
    toast({ title: "Traversal Complete", description: `${list.length} nodes traversed` });
  };

  const handleReset = () => {
    setList([]);
    setConsole(["Linked List reset"]);
    setInput("");
    setDeleteInput("");
    setNextId(0);
  };

  const cCode = `// Linked List Implementation in C
typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* head = NULL;

void insertAtHead(int value) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->data = value;
    newNode->next = head;
    head = newNode;
    printf("Inserted %d at head\\n", value);
}

void insertAtTail(int value) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->data = value;
    newNode->next = NULL;
    
    if (head == NULL) {
        head = newNode;
        return;
    }
    
    Node* temp = head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
    printf("Inserted %d at tail\\n", value);
}

void deleteNode(int value) {
    if (head == NULL) {
        printf("List is empty\\n");
        return;
    }
    
    if (head->data == value) {
        Node* temp = head;
        head = head->next;
        free(temp);
        printf("Deleted %d\\n", value);
        return;
    }
    
    Node* current = head;
    while (current->next != NULL && 
           current->next->data != value) {
        current = current->next;
    }
    
    if (current->next == NULL) {
        printf("Element not found\\n");
        return;
    }
    
    Node* temp = current->next;
    current->next = temp->next;
    free(temp);
    printf("Deleted %d\\n", value);
}

void traverse() {
    Node* temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\\n");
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
              Linked List Visualizer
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
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    Linked List Visualization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 space-y-3">
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter value"
                        className="max-w-[200px]"
                      />
                      <Button onClick={handleInsertHead} disabled={animating}>Insert Head</Button>
                      <Button onClick={handleInsertTail} disabled={animating}>Insert Tail</Button>
                      <Button onClick={handleTraverse} variant="outline">Traverse</Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={deleteInput}
                        onChange={(e) => setDeleteInput(e.target.value)}
                        placeholder="Value to delete"
                        className="max-w-[200px]"
                      />
                      <Button onClick={handleDelete} variant="destructive" disabled={animating}>Delete</Button>
                      <Button onClick={handleReset} variant="secondary">Reset</Button>
                    </div>
                  </div>

                  <div className="relative min-h-[250px] bg-muted/30 rounded-lg p-8 overflow-x-auto">
                    {list.length === 0 ? (
                      <div className="text-center text-muted-foreground">
                        <p>HEAD → NULL</p>
                        <p className="text-sm mt-2">List is empty</p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-primary font-mono">HEAD →</span>
                        {list.map((node, index) => (
                          <div key={node.id} className="flex items-center gap-4 animate-fade-in">
                            <div className="flex flex-col items-center">
                              <div className="w-24 h-24 bg-primary/20 border-2 border-primary rounded-lg flex flex-col items-center justify-center shadow-glow">
                                <div className="text-2xl font-bold text-primary">{node.value}</div>
                                <div className="text-xs text-muted-foreground mt-1">next</div>
                              </div>
                            </div>
                            {index < list.length - 1 && (
                              <ArrowRight className="w-6 h-6 text-primary" />
                            )}
                          </div>
                        ))}
                        <ArrowRight className="w-6 h-6 text-primary" />
                        <span className="text-sm text-muted-foreground font-mono">NULL</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 text-sm text-muted-foreground">
                    <p>Nodes: {list.length}</p>
                  </div>
                </CardContent>
              </Card>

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
                    <p className="text-muted-foreground">Insert at Head:</p>
                    <p className="text-primary font-mono">Time: O(1), Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Insert at Tail:</p>
                    <p className="text-primary font-mono">Time: O(n), Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Delete:</p>
                    <p className="text-primary font-mono">Time: O(n), Space: O(1)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Traverse:</p>
                    <p className="text-primary font-mono">Time: O(n), Space: O(1)</p>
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

export default LinkedList;
