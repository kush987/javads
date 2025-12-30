# JavaDS

Java-style Data Structures & Algorithms SDK.

## Installation

### Option 1: Install from Local Path (Development)

If you want to use this package in another project on your machine:

```bash
# In your other project
npm install /path/to/javads-project/packages/algorithms
npm install /path/to/javads-project/packages/core
```

Or using relative paths:
```bash
npm install ../javads-project/packages/algorithms
npm install ../javads-project/packages/core
```

### Option 2: Use npm link (Development)

```bash
# In the javads-project root directory
cd packages/core
npm link
cd ../algorithms
npm link
npm link @javads/core

# In your other project
npm link @javads/algorithms
```

### Option 3: Publish to npm (Production)

```bash
# Build the packages first
npm run build

# Publish (requires npm account setup)
cd packages/core
npm publish --access public
cd ../algorithms
npm publish --access public
```

Then install in your project:
```bash
npm install @javads/algorithms
```

### Option 4: Install from Git Repository

```bash
npm install git+https://github.com/yourusername/javads-project.git#packages/algorithms
```

## Usage

All functionality is available through `@javads/algorithms`, which re-exports everything from `@javads/core` plus sorting algorithms.

### Quick Reference

| Category | Data Structures | Import Example |
|----------|----------------|----------------|
| **Linear** | `Stack`, `Queue`, `Deque`, `LinkedList` | `import { Stack, Queue } from '@javads/algorithms'` |
| **Map/Set** | `HashMap`, `HashSet` | `import { HashMap, HashSet } from '@javads/algorithms'` |
| **Tree** | `BinarySearchTree`, `AVLTree`, `RedBlackTree`, `BinaryTree` | `import { BinarySearchTree, AVLTree } from '@javads/algorithms'` |
| **Graph** | `Graph` | `import { Graph } from '@javads/algorithms'` |
| **Heap** | `PriorityQueue` | `import { PriorityQueue } from '@javads/algorithms'` |
| **Trie** | `Trie` | `import { Trie } from '@javads/algorithms'` |
| **Sorting** | `BubbleSort`, `InsertionSort`, `MergeSort`, `QuickSort`, etc. | `import { QuickSort, MergeSort } from '@javads/algorithms'` |
| **Iteration** | `Iterator`, `Iterable`, `Comparator` | `import { Iterator, Comparator } from '@javads/algorithms'` |

### Linear Data Structures

#### Stack

```typescript
import { Stack } from '@javads/algorithms';

const stack = new Stack<number>();
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack.pop()); // 3
console.log(stack.peek()); // 2
console.log(stack.size()); // 2
```

#### Queue

```typescript
import { Queue } from '@javads/algorithms';

const queue = new Queue<string>();
queue.enqueue('first');
queue.enqueue('second');
queue.enqueue('third');
console.log(queue.dequeue()); // 'first'
console.log(queue.front()); // 'second'
```

#### Deque (Double-ended Queue)

```typescript
import { Deque } from '@javads/algorithms';

const deque = new Deque<number>();
deque.addFirst(1);
deque.addLast(2);
deque.addFirst(0);
console.log(deque.removeFirst()); // 0
console.log(deque.removeLast()); // 2
```

#### LinkedList

```typescript
import { LinkedList } from '@javads/algorithms';

const list = new LinkedList<number>();
list.add(1);
list.add(2);
list.add(3);
list.addAt(1, 1.5); // Insert at index
console.log(list.get(1)); // 1.5
list.remove(2);
console.log(list.size()); // 3
```

### Map & Set Structures

#### HashMap

```typescript
import { HashMap } from '@javads/algorithms';

const map = new HashMap<string, number>();
map.put('apple', 5);
map.put('banana', 3);
map.put('cherry', 8);
console.log(map.get('banana')); // 3
console.log(map.containsKey('apple')); // true
map.remove('cherry');
console.log(map.size()); // 2
```

#### HashSet

```typescript
import { HashSet } from '@javads/algorithms';

const set = new HashSet<string>();
set.add('red');
set.add('green');
set.add('blue');
set.add('red'); // Duplicate, won't be added
console.log(set.contains('green')); // true
console.log(set.size()); // 3
set.remove('blue');
```

### Tree Structures

#### BinarySearchTree

```typescript
import { BinarySearchTree } from '@javads/algorithms';

const bst = new BinarySearchTree<number>();
bst.insert(5);
bst.insert(3);
bst.insert(7);
bst.insert(2);
bst.insert(4);
console.log(bst.contains(3)); // true
bst.remove(3);
console.log(bst.inOrder()); // [2, 4, 5, 7]
```

#### AVLTree

```typescript
import { AVLTree } from '@javads/algorithms';

const avl = new AVLTree<number>();
avl.insert(10);
avl.insert(20);
avl.insert(30); // Automatically balanced
avl.insert(40);
avl.insert(50);
console.log(avl.height()); // Balanced height
```

#### RedBlackTree

```typescript
import { RedBlackTree } from '@javads/algorithms';

const rbt = new RedBlackTree<number>();
rbt.insert(10);
rbt.insert(20);
rbt.insert(30);
rbt.insert(15);
console.log(rbt.contains(20)); // true
```

### Graph

```typescript
import { Graph } from '@javads/algorithms';

const graph = new Graph<number>();
graph.addVertex(1);
graph.addVertex(2);
graph.addVertex(3);
graph.addEdge(1, 2, 5); // Edge with weight 5
graph.addEdge(2, 3, 3);
console.log(graph.hasEdge(1, 2)); // true
console.log(graph.getNeighbors(2)); // [1, 3]
```

### Heap

#### PriorityQueue

```typescript
import { PriorityQueue } from '@javads/algorithms';

// Min-heap (default)
const minHeap = new PriorityQueue<number>();
minHeap.offer(5);
minHeap.offer(2);
minHeap.offer(8);
minHeap.offer(1);
console.log(minHeap.poll()); // 1 (smallest)

// Max-heap with custom comparator
const maxHeap = new PriorityQueue<number>((a, b) => b - a);
maxHeap.offer(5);
maxHeap.offer(2);
maxHeap.offer(8);
console.log(maxHeap.poll()); // 8 (largest)
```

### Trie

```typescript
import { Trie } from '@javads/algorithms';

const trie = new Trie();
trie.insert('apple');
trie.insert('app');
trie.insert('application');
console.log(trie.search('app')); // true
console.log(trie.startsWith('app')); // true
console.log(trie.search('appl')); // false
trie.delete('app');
```

### Sorting Algorithms

#### Basic Usage

```typescript
import { InsertionSort, MergeSort, QuickSort } from '@javads/algorithms';

const numbers = [64, 34, 25, 12, 22, 11, 90];
const sorter = new QuickSort<number>();
const sorted = sorter.sort(numbers);
console.log(sorted); // [11, 12, 22, 25, 34, 64, 90]
```

#### Available Sorting Algorithms

- `BubbleSort` - Simple bubble sort algorithm
- `InsertionSort` - Efficient for small arrays
- `MergeSort` - Stable O(n log n) sorting
- `QuickSort` - Fast average-case performance
- `SelectionSort` - Simple selection-based sort
- `CountingSort` - Linear time for integer ranges
- `HeapSort` - In-place heap-based sort
- `RadixSort` - Digit-based sorting

#### Custom Comparators

```typescript
import { QuickSort, Comparator } from '@javads/algorithms';

interface Person {
  name: string;
  age: number;
}

const people: Person[] = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 35 }
];

const quickSort = new QuickSort<Person>();
const sortedByAge = quickSort.sort(people, (a, b) => a.age - b.age);
```

### Iteration Utilities

#### Iterator & Iterable

```typescript
import { Iterator, Iterable } from '@javads/algorithms';

// Custom iterable collection
class NumberCollection implements Iterable<number> {
  private numbers: number[] = [1, 2, 3, 4, 5];
  
  iterator(): Iterator<number> {
    let index = 0;
    return {
      hasNext: () => index < this.numbers.length,
      next: () => this.numbers[index++]
    };
  }
}

const collection = new NumberCollection();
const iterator = collection.iterator();
while (iterator.hasNext()) {
  console.log(iterator.next());
}
```

#### Comparator

```typescript
import { Comparator } from '@javads/algorithms';

const numberComparator: Comparator<number> = {
  compare: (a, b) => a - b
};

console.log(numberComparator.compare(5, 3)); // 2 (positive means a > b)
console.log(numberComparator.compare(3, 5)); // -2 (negative means a < b)
console.log(numberComparator.compare(5, 5)); // 0 (equal)
```

## Building

```bash
# Build all packages
npm run build

# Build individual package
cd packages/algorithms
npm run build
```