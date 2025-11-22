import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Home, ArrowLeft, Play, RotateCcw, Terminal, Code2, Zap } from "lucide-react";

const Sorting = () => {
  const [array, setArray] = useState<number[]>([64, 34, 25, 12, 22, 11, 90]);
  const [algorithm, setAlgorithm] = useState("bubble");
  const [sorting, setSorting] = useState(false);
  const [speed, setSpeed] = useState([300]);
  const [console, setConsole] = useState<string[]>(["Ready to sort"]);

  const addToConsole = (message: string) => {
    setConsole(prev => [...prev, `> ${message}`]);
  };

  const resetArray = () => {
    setArray([64, 34, 25, 12, 22, 11, 90]);
    setConsole(["Array reset"]);
  };

  const bubbleSort = async () => {
    addToConsole("Starting Bubble Sort...");
    const arr = [...array];
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        addToConsole(`Comparing ${arr[j]} and ${arr[j + 1]}`);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          addToConsole(`Swapped ${arr[j + 1]} and ${arr[j]}`);
          setArray([...arr]);
          await new Promise(resolve => setTimeout(resolve, speed[0]));
        }
      }
    }
    addToConsole("Bubble Sort completed!");
  };

  const insertionSort = async () => {
    addToConsole("Starting Insertion Sort...");
    const arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      addToConsole(`Key = ${key}`);
      while (j >= 0 && arr[j] > key) {
        addToConsole(`Moving ${arr[j]} forward`);
        arr[j + 1] = arr[j];
        j--;
        setArray([...arr]);
        await new Promise(resolve => setTimeout(resolve, speed[0]));
      }
      arr[j + 1] = key;
      addToConsole(`Inserted ${key} at position ${j + 1}`);
      setArray([...arr]);
      await new Promise(resolve => setTimeout(resolve, speed[0]));
    }
    addToConsole("Insertion Sort completed!");
  };

  const selectionSort = async () => {
    addToConsole("Starting Selection Sort...");
    const arr = [...array];
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        addToConsole(`Comparing ${arr[minIdx]} and ${arr[j]}`);
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        addToConsole(`Swapping ${arr[i]} with ${arr[minIdx]}`);
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
        await new Promise(resolve => setTimeout(resolve, speed[0]));
      }
    }
    addToConsole("Selection Sort completed!");
  };

  const startSort = async () => {
    if (sorting) return;
    setSorting(true);
    setConsole([]);
    
    if (algorithm === "bubble") await bubbleSort();
    else if (algorithm === "insertion") await insertionSort();
    else if (algorithm === "selection") await selectionSort();
    
    setSorting(false);
  };

  const getAlgorithmCode = () => {
    if (algorithm === "bubble") {
      return `// Bubble Sort in C
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++) {
        for (int j = 0; j < n-i-1; j++) {
            if (arr[j] > arr[j+1]) {
                // Swap
                int temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}`;
    } else if (algorithm === "insertion") {
      return `// Insertion Sort in C
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`;
    } else {
      return `// Selection Sort in C
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++) {
        int min_idx = i;
        for (int j = i+1; j < n; j++) {
            if (arr[j] < arr[min_idx])
                min_idx = j;
        }
        // Swap
        int temp = arr[min_idx];
        arr[min_idx] = arr[i];
        arr[i] = temp;
    }
}`;
    }
  };

  const getComplexity = () => {
    if (algorithm === "bubble") {
      return { best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)" };
    } else if (algorithm === "insertion") {
      return { best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)" };
    } else {
      return { best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)" };
    }
  };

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
              Sorting Algorithms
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
                <CardTitle>Sorting Visualizer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4 flex-wrap items-center">
                  <Select value={algorithm} onValueChange={setAlgorithm} disabled={sorting}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bubble">Bubble Sort</SelectItem>
                      <SelectItem value="insertion">Insertion Sort</SelectItem>
                      <SelectItem value="selection">Selection Sort</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={startSort} disabled={sorting}>
                    <Play className="w-4 h-4 mr-2" />
                    {sorting ? "Sorting..." : "Start"}
                  </Button>
                  <Button onClick={resetArray} disabled={sorting} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Speed: {speed[0]}ms</label>
                  <Slider value={speed} onValueChange={setSpeed} min={50} max={1000} step={50} className="w-full" />
                </div>

                <div className="h-64 bg-muted/30 rounded-lg p-6 flex items-end justify-around gap-2">
                  {array.map((val, i) => (
                    <div 
                      key={i} 
                      className="w-full bg-gradient-to-t from-primary to-primary/70 rounded-t transition-all duration-200 flex items-end justify-center"
                      style={{ height: `${(val / 100) * 100}%` }}
                    >
                      <span className="text-xs text-primary-foreground mb-1">{val}</span>
                    </div>
                  ))}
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
                    <code className="text-primary/90">{getAlgorithmCode()}</code>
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
                    <p className="text-xs text-muted-foreground mb-1">Best Case</p>
                    <p className="text-sm font-mono text-green-500">{getComplexity().best}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Average Case</p>
                    <p className="text-sm font-mono text-yellow-500">{getComplexity().average}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Worst Case</p>
                    <p className="text-sm font-mono text-red-500">{getComplexity().worst}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Space Complexity</p>
                    <p className="text-sm font-mono text-blue-500">{getComplexity().space}</p>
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

export default Sorting;
