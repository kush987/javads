/**
 * Java-style Trie (Prefix Tree) implementation
 *
 * Time Complexity:
 *  - insert/search/delete: O(L)
 *  - prefix operations:    O(L)
 *  - autocomplete:        O(N) in subtree
 */

class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord = false;
  wordCount = 0; // how many words pass through this node
}

export class Trie {
  private root = new TrieNode();
  private totalWords = 0;

  constructor(private caseSensitive = true) {}

  /* ================= Utilities ================= */

  private normalize(word: string): string {
    return this.caseSensitive ? word : word.toLowerCase();
  }

  /* ================= Insert ================= */

  insert(word: string): void {
    word = this.normalize(word);
    let node = this.root;

    for (const ch of word) {
      if (!node.children.has(ch)) {
        node.children.set(ch, new TrieNode());
      }
      node = node.children.get(ch)!;
      node.wordCount++;
    }

    if (!node.isEndOfWord) {
      node.isEndOfWord = true;
      this.totalWords++;
    }
  }

  /* ================= Search ================= */

  search(word: string): boolean {
    const node = this.findNode(word);
    return !!node && node.isEndOfWord;
  }

  startsWith(prefix: string): boolean {
    return !!this.findNode(prefix);
  }

  /* ================= Delete ================= */

  delete(word: string): boolean {
    word = this.normalize(word);

    const deleteRec = (node: TrieNode, depth: number): boolean => {
      if (depth === word.length) {
        if (!node.isEndOfWord) return false;
        node.isEndOfWord = false;
        this.totalWords--;
        return node.children.size === 0;
      }

      const ch = word[depth];
      const child = node.children.get(ch);
      if (!child) return false;

      const shouldDeleteChild = deleteRec(child, depth + 1);

      if (shouldDeleteChild) {
        node.children.delete(ch);
      } else {
        child.wordCount--;
      }

      return node.children.size === 0 && !node.isEndOfWord;
    };

    return deleteRec(this.root, 0);
  }

  /* ================= Counting ================= */

  countWords(): number {
    return this.totalWords;
  }

  countPrefix(prefix: string): number {
    const node = this.findNode(prefix);
    return node ? node.wordCount : 0;
  }

  /* ================= Autocomplete ================= */

  autocomplete(prefix: string): string[] {
    const results: string[] = [];
    prefix = this.normalize(prefix);
    const node = this.findNode(prefix);
    if (!node) return results;

    const dfs = (n: TrieNode, path: string) => {
      if (n.isEndOfWord) results.push(path);
      for (const [ch, child] of n.children) {
        dfs(child, path + ch);
      }
    };

    dfs(node, prefix);
    return results;
  }

  /* ================= All Words ================= */

  getAllWords(): string[] {
    return this.autocomplete("");
  }

  /* ================= Longest Common Prefix ================= */

  longestCommonPrefix(): string {
    let node = this.root;
    let prefix = "";

    while (node.children.size === 1 && !node.isEndOfWord) {
      const [ch, next] = node.children.entries().next().value!;
      prefix += ch;
      node = next;
    }
    return prefix;
  }

  /* ================= Utility ================= */

  clear(): void {
    this.root = new TrieNode();
    this.totalWords = 0;
  }

  private findNode(word: string): TrieNode | null {
    word = this.normalize(word);
    let node = this.root;

    for (const ch of word) {
      const next = node.children.get(ch);
      if (!next) return null;
      node = next;
    }
    return node;
  }

  /* ================= Wildcard Search ================= */

  /**
   * Search with wildcard pattern (e.g., "a*b" matches "aab", "acb", etc.)
   * Supports '*' as wildcard matching any sequence of characters
   */
  wildcardSearch(pattern: string): string[] {
    const results: string[] = [];
    pattern = this.normalize(pattern);

    const search = (node: TrieNode, pattern: string, current: string): void => {
      if (pattern.length === 0) {
        if (node.isEndOfWord) {
          results.push(current);
        }
        return;
      }

      const ch = pattern[0];
      const remaining = pattern.slice(1);

      if (ch === '*') {
        // Match zero or more characters
        // Option 1: Match zero characters
        search(node, remaining, current);

        // Option 2: Match one or more characters
        for (const [nextCh, child] of node.children) {
          search(child, pattern, current + nextCh); // Keep * in pattern
        }
      } else {
        // Match exact character
        const child = node.children.get(ch);
        if (child) {
          search(child, remaining, current + ch);
        }
      }
    };

    search(this.root, pattern, "");
    return results;
  }

  /**
   * Check if pattern matches any word in the trie
   */
  wildcardMatch(pattern: string): boolean {
    return this.wildcardSearch(pattern).length > 0;
  }
}

// 🔥 NEXT POWER UPGRADES

// 1️⃣ Compressed Trie (Radix Tree)
// 2️⃣ Suffix Trie
// 3️⃣ Wildcard search (a*b)
// 4️⃣ Spell checker
// 5️⃣ Visualizer hooks

// If you want Radix Trie or Spell Checker next, say the word — you’re now at search-engine level DS 🚀
