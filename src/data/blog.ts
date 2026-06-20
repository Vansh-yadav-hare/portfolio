export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: Date;
  author: string;
  image: string;
  content: string;
  readingTime: number;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-ai-agents-langgraph",
    title: "Orchestrating Stateful Multi-Agent AI Workflows with LangGraph",
    description: "Learn how to build stateful multi-agent systems using LangGraph and LangChain for complex logical workflows.",
    date: new Date("2026-04-12"),
    author: "Vansh Yadav",
    image: "/images/blog/langgraph.jpg",
    readingTime: 6,
    tags: ["AI", "LangGraph", "Python", "LLMs"],
    content: `Stateful multi-agent workflows represent the next frontier of LLM orchestration. Standard linear chains fail when confronted with loops, conditional logic, and state management. LangGraph offers a clean graph-based framework to define state, nodes, and conditional edges.

### Core Concepts

1. **State**: A shared memory structure mutated by graph nodes.
2. **Nodes**: Operations representing LLM evaluations, tools, or data checks.
3. **Edges**: Connections that coordinate node sequences dynamically.

\`\`\`python
from langgraph.graph import StateGraph, END
# Define and compile graph
builder = StateGraph(State)
builder.add_node("agent", call_agent)
builder.add_node("tool", call_tool)
builder.set_entry_point("agent")
builder.add_conditional_edges("agent", should_continue)
graph = builder.compile()
\`\`\`

By utilizing state graphs, we can allow tools to verify outputs, repeat failing calls, or branch execution paths based on variables, resulting in significantly higher reliability for production applications.`
  },
  {
    slug: "vector-search-pinecone",
    title: "Optimizing Retrieval Accuracy in RAG Pipelines using Pinecone",
    description: "An in-depth guide to improving precision in Retrieval-Augmented Generation workflows via metadata indexing and hybrid search.",
    date: new Date("2025-11-05"),
    author: "Vansh Yadav",
    image: "/images/blog/pinecone.jpg",
    readingTime: 8,
    tags: ["RAG", "Vector Databases", "Pinecone", "Semantic Search"],
    content: `Retrieval-Augmented Generation (RAG) is only as good as the documents retrieved. Simply creating embeddings and running cosine similarity searches leads to context dilution and poor answers.

### Optimization Strategies

1. **Parent-Child Chunking**: Store small chunks for semantic searching, but return larger parent document text to the LLM.
2. **Metadata Filtering**: Index namespaces and filter queries at the database layer.
3. **Hybrid Search**: Merge dense vector searching with sparse BM25 keyword retrievals.

Through indexing, parent chunk retrievals, and hybrid querying, we can increase precision from a base 60% up to 90%, mitigating LLM hallucination and context size consumption.`
  }
];
