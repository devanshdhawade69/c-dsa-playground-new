import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, ArrowLeft, Terminal, Code2, Zap, Search, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";

type Algorithm = "linear" | "binary";

const Searching = () => {
  const [array, setArray] = useState<number[]>([10, 23, 35, 42, 56, 67, 78, 89, 95]);
  const [searchValue, setSearchValue] = useState("");
  const [algorithm, setAlgorithm] = useState<Algorithm>("linear");
  const [searching, setSearching] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [foundIndex, setFoundIndex] = useState<number>(-1);
  const [console, setConsole] = useState<string[]>(["Array is sorted for Binary Search"]);

  const addToConsole = (message: string) => {
    setConsole(prev => [...prev, `> ${message}`]);
  };

  const generateSortedArray = () => {
    const newArray = Array.from({ length: 9 }, (_, i) => (i + 1) * 10 + Math.floor(Math.random() * 8));
    newArray.sort((a, b) => a - b);
    setArray(newArray);
    setFoundIndex(-1);
    setCurrentIndex(-1);
    addToConsole("Generated new sorted array");
  };

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const linearSearch = async (target: number) => {
    addToConsole(`Linear Search for ${target}...`);
    
    for (let i = 0; i < array.length; i++) {
      setCurrentIndex(i);
      await delay(500);
      
      if (array[i] === target) {
        setFoundIndex(i);
        setCurrentIndex(-1);
        addToConsole(`Found ${target} at index ${i}`);
        toast({ title: "Found!", description: `Element found at index ${i}` });
        return;
      }
    }
    
    setCurrentIndex(-1);
    addToConsole(`${target} not found in array`);
    toast({ title: "Not Found", description: "Element not in array", variant: "destructive" });
  };

  const binarySearch = async (target: number) => {
    addToConsole(`Binary Search for ${target}...`);
    let left = 0;
    let right = array.length - 1;
    let steps = 0;
    
    while (left <= right) {
      steps++;
      const mid = Math.floor((left + right) / 2);
      setCurrentIndex(mid);
      await delay(800);
      
      addToConsole(`Step ${steps}: Checking index ${mid} (value: ${array[mid]})`);
      
      if (array[mid] === target) {
        setFoundIndex(mid);
        setCurrentIndex(-1);
        addToConsole(`Found ${target} at index ${mid} in ${steps} steps`);
        toast({ title: "Found!", description: `Element found at index ${mid}` });
        return;
      }
      
      if (array[mid] < target) {
        addToConsole(`${array[mid]} < ${target}, searching right half`);
        left = mid + 1;
      } else {
        addToConsole(`${array[mid]} > ${target}, searching left half`);
        right = mid - 1;
      }
    }
    
    setCurrentIndex(-1);
    addToConsole(`${target} not found after ${steps} steps`);
    toast({ title: "Not Found", description: "Element not in array", variant: "destructive" });
  };

  const startSearch = async () => {
    if (searching) return;
    const target = parseInt(searchValue);
    if (isNaN(target)) {
      toast({ title: "Invalid Input", description: "Please enter a number", variant: "destructive" });
      return;
    }
    
    setSearching(true);
    setFoundIndex(-1);
    setCurrentIndex(-1);
    
    try {
      if (algorithm === "linear") {
        await linearSearch(target);
      } else {
        await binarySearch(target);
      }
    } catch (error) {
      addToConsole("Search interrupted");
    }
    
    setSearching(false);
  };

  const algorithmCodes: Record<Algorithm, string> = {
    linear: `// Linear Search in C
int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;  // Found at index i
        }
    }
    return -1;  // Not found
}

// Time: O(n)
// Space: O(1)
// Works on unsorted arrays`,
    binary: `// Binary Search in C
int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) {
            return mid;  // Found at index mid
        }
        
        if (arr[mid] < target) {
            left = mid + 1;  // Search right half
        } else {
            right = mid - 1;  // Search left half
        }
    }
    
    return -1;  // Not found
}

// Time: O(log n)
// Space: O(1)
// Requires sorted array`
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
              Searching Algorithms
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
                    Search Visualization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 space-y-4">
                    <div className="flex items-center gap-4 flex-wrap">
                      <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as Algorithm)}>
                        <SelectTrigger className="w-[200px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="linear">Linear Search</SelectItem>
                          <SelectItem value="binary">Binary Search</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder="Search value"
                        className="max-w-[150px]"
                        onKeyPress={(e) => e.key === "Enter" && startSearch()}
                      />
                      <Button onClick={startSearch} disabled={searching}>
                        <Search className="w-4 h-4 mr-2" />
                        Search
                      </Button>
                      <Button onClick={generateSortedArray} variant="secondary" disabled={searching}>
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Randomize
                      </Button>
                    </div>
                  </div>

                  <div className="relative min-h-[300px] bg-muted/30 rounded-lg p-8">
                    <div className="flex items-center justify-center gap-2 flex-wrap">
                      {array.map((value, index) => (
                        <div
                          key={index}
                          className={`w-16 h-16 rounded-lg flex items-center justify-center text-lg font-bold transition-all duration-300 ${
                            foundIndex === index
                              ? "bg-green-500 text-white scale-110 shadow-glow"
                              : currentIndex === index
                              ? "bg-yellow-500 text-black scale-105"
                              : "bg-primary/20 border-2 border-primary text-primary"
                          }`}
                        >
                          {value}
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 text-center text-sm text-muted-foreground">
                      {foundIndex >= 0 ? (
                        <p className="text-green-500 font-semibold">✓ Found at index {foundIndex}</p>
                      ) : currentIndex >= 0 ? (
                        <p className="text-yellow-500">Checking index {currentIndex}...</p>
                      ) : (
                        <p>Enter a value and click Search</p>
                      )}
                    </div>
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
                  <div className="bg-black/50 rounded-lg p-4 h-40 overflow-y-auto font-mono text-sm text-green-400">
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
                  <div className="bg-black/50 rounded-lg p-4 h-[350px] overflow-y-auto">
                    <pre className="text-xs text-cyan-300 font-mono whitespace-pre-wrap">
                      {algorithmCodes[algorithm]}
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
                <CardContent className="space-y-3 text-sm">
                  {algorithm === "linear" ? (
                    <>
                      <div>
                        <p className="text-muted-foreground">Time Complexity:</p>
                        <p className="text-primary font-mono">O(n)</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Space Complexity:</p>
                        <p className="text-primary font-mono">O(1)</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Best Case:</p>
                        <p className="text-primary font-mono">O(1) - First element</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Worst Case:</p>
                        <p className="text-primary font-mono">O(n) - Last element</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="text-muted-foreground">Time Complexity:</p>
                        <p className="text-primary font-mono">O(log n)</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Space Complexity:</p>
                        <p className="text-primary font-mono">O(1)</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Requirement:</p>
                        <p className="text-primary font-mono">Sorted Array</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Best Case:</p>
                        <p className="text-primary font-mono">O(1) - Middle element</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Searching;
