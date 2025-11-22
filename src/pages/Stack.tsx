import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const MAX_SIZE = 6;

const STACK_CODE = `// Stack Implementation in C
#include <stdio.h>
#define MAX 100

int stack[MAX];
int top = -1;

// Push operation
void push(int value) {
    if (top >= MAX - 1) {
        printf("Stack Overflow!\\n");
        return;
    }
    stack[++top] = value;
    printf("Pushed %d\\n", value);
}

// Pop operation
int pop() {
    if (top < 0) {
        printf("Stack Underflow!\\n");
        return -1;
    }
    return stack[top--];
}

// Peek operation
int peek() {
    if (top < 0) {
        printf("Stack is empty!\\n");
        return -1;
    }
    return stack[top];
}`;

const Stack = () => {
  const [stack, setStack] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [consoleMsg, setConsoleMsg] = useState("Ready to operate on stack");

  const handlePush = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      setConsoleMsg("❌ Invalid input! Enter a number");
      toast.error("Please enter a valid number");
      return;
    }
    
    if (stack.length >= MAX_SIZE) {
      setConsoleMsg("❌ Stack Overflow! Cannot push more elements");
      toast.error("Stack Overflow!");
      return;
    }

    setStack([...stack, value]);
    setConsoleMsg(`✅ Pushed ${value} onto stack`);
    toast.success(`Pushed ${value}`);
    setInputValue("");
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setConsoleMsg("❌ Stack Underflow! Stack is empty");
      toast.error("Stack Underflow!");
      return;
    }

    const poppedValue = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    setConsoleMsg(`✅ Popped ${poppedValue} from stack`);
    toast.success(`Popped ${poppedValue}`);
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      setConsoleMsg("❌ Stack is empty! Nothing to peek");
      toast.error("Stack is empty!");
      return;
    }

    const topValue = stack[stack.length - 1];
    setConsoleMsg(`👁️ Top element: ${topValue}`);
    toast.info(`Top: ${topValue}`);
  };

  const handleReset = () => {
    setStack([]);
    setConsoleMsg("🔄 Stack reset successfully");
    toast.success("Stack cleared!");
    setInputValue("");
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Stack Visualizer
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
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Stack Visualization</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      Size: {stack.length}/{MAX_SIZE}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="min-h-[400px] flex flex-col-reverse items-center justify-start gap-2 p-8 bg-background/50 rounded-lg border border-border/50">
                    {stack.length === 0 ? (
                      <div className="flex items-center justify-center h-full text-muted-foreground">
                        Stack is empty. Push some elements!
                      </div>
                    ) : (
                      stack.map((value, index) => (
                        <div
                          key={index}
                          className="w-48 h-16 bg-gradient-primary rounded-lg flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-glow-primary animate-slide-up border-2 border-primary/50"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          {value}
                        </div>
                      ))
                    )}
                    <div className="w-48 h-1 bg-primary/50 rounded-full" />
                  </div>
                </CardContent>
              </Card>

              {/* Controls */}
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Enter value"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handlePush()}
                      className="bg-input border-border/50 focus:border-primary"
                    />
                    <Button onClick={handlePush} className="bg-gradient-primary hover:shadow-glow-primary">
                      Push
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <Button onClick={handlePop} variant="outline" className="border-secondary hover:bg-secondary/20">
                      Pop
                    </Button>
                    <Button onClick={handlePeek} variant="outline" className="border-accent hover:bg-accent/20">
                      Peek
                    </Button>
                    <Button onClick={handleReset} variant="outline" className="border-destructive hover:bg-destructive/20">
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Console */}
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-sm font-mono">Console Output</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-background/50 rounded p-4 font-mono text-sm text-primary border border-border/50">
                    {consoleMsg}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Code & Complexity */}
            <div className="space-y-6">
              <Card className="bg-card/50 backdrop-blur-sm sticky top-4">
                <CardHeader>
                  <CardTitle>C Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-background/50 rounded p-4 overflow-x-auto text-xs font-mono border border-border/50">
                    <code className="text-foreground">{STACK_CODE}</code>
                  </pre>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Complexity Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-primary">Push Operation:</p>
                    <p className="text-muted-foreground">Time: O(1) | Space: O(1)</p>
                  </div>
                  <div>
                    <p className="font-semibold text-secondary">Pop Operation:</p>
                    <p className="text-muted-foreground">Time: O(1) | Space: O(1)</p>
                  </div>
                  <div>
                    <p className="font-semibold text-accent">Peek Operation:</p>
                    <p className="text-muted-foreground">Time: O(1) | Space: O(1)</p>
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

export default Stack;
