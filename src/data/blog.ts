import { BLOG_DETAILS } from "./blogDetails";

export interface BlogPost {
  id: string;
  title: string;
  preview: string;
  category: "Frontend" | "Backend" | "Database" | "Deep Learning";
  tags: string[];
  sections: { heading: string; text: string; code?: string }[];
  source: { title: string; url: string };
}

export const POSTS: BlogPost[] = [
  {
    id: "nextjs-server-client-boundaries",
    title: "Next.js: where should the client boundary begin?",
    preview: "Build a product page that keeps data access on the server and interaction close to the user.",
    category: "Frontend", tags: ["Next.js", "React", "Architecture"],
    sections: [
      { heading: "Start with the interaction", text: "Imagine a print-order page: it displays document information and lets someone choose a quantity. In the App Router, pages and layouts are Server Components by default. Keep the data-loading page on the server and move the quantity selector into a small Client Component. That boundary follows a useful product distinction: reading an order and editing a quantity are separate responsibilities." },
      { heading: "Make the boundary explicit", text: "A component using state or browser events needs a client boundary. The use client directive also brings its imported component dependencies into the client module graph. Give the selector only the data it needs, using serializable props; keep database access and secrets in server-only code.", code: "// Quantity.tsx\n'use client';\nimport { useState } from 'react';\n\nexport function Quantity() {\n  const [count, setCount] = useState(1);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Copies: {count}\n    </button>\n  );\n}" },
      { heading: "Check the result", text: "Review the component tree when adding interaction. Does a new button require the whole page to become a Client Component? Usually the button can own that interaction. A final order submission still needs server-side validation: a displayed quantity or price is input, not proof that an order is valid." },
    ],
    source: { title: "Next.js: Server and Client Components", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" },
  },
  {
    id: "pytorch-gradient-lifecycle",
    title: "PyTorch: understand the gradient lifecycle",
    preview: "A small training loop explains why clearing gradients, backpropagation, and optimizer updates are different steps.",
    category: "Deep Learning", tags: ["PyTorch", "Deep Learning", "Autograd"],
    sections: [
      { heading: "Follow one batch", text: "A training step starts with predictions and a loss. Autograd tracks operations involving tensors that require gradients, allowing the backward pass to calculate derivatives. Those derivatives describe how the current loss changes with the parameters. They do not update the model by themselves." },
      { heading: "Separate calculation from update", text: "Calling backward accumulates gradients. Clear them before each independent optimization step, calculate the loss, then ask the optimizer to update parameters. Accumulating across several batches can be intentional, but forgetting to clear them changes the training procedure.", code: "optimizer.zero_grad()\npredictions = model(inputs)\nloss = loss_fn(predictions, targets)\nloss.backward()\noptimizer.step()" },
      { heading: "Debug before scaling", text: "Start with a tiny batch and check that the loss is finite. Inspect whether the expected parameters receive gradients. If training fails, trace the tensor operations before adding a larger model or dataset. A disconnected computation graph cannot be repaired by training for more epochs." },
    ],
    source: { title: "PyTorch: optimizing model parameters", url: "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html" },
  },
  {
    id: "postgresql-index-query-shape",
    title: "PostgreSQL indexes begin with a query",
    preview: "Use an order-history example to reason about selective lookups and the cost of maintaining an index.",
    category: "Database", tags: ["PostgreSQL", "SQL", "Performance"],
    sections: [
      { heading: "Write down the access pattern", text: "Suppose a dashboard repeatedly looks up orders by customer ID. Without a suitable index, PostgreSQL may scan the table to find matches. An index offers another way to locate rows, particularly when the query returns a small fraction of the table. Start with the query people actually run, rather than indexing every column." },
      { heading: "Try one focused change", text: "A simple customer lookup gives you a concrete candidate. Compare the query plan before and after adding the index, using data with a realistic distribution. The existence of an index does not guarantee the planner will choose it.", code: "CREATE INDEX orders_customer_idx\nON orders (customer_id);\n\nEXPLAIN\nSELECT id, status\nFROM orders\nWHERE customer_id = 42;" },
      { heading: "Account for the other workload", text: "Indexes consume storage and add maintenance work when indexed data changes. A dashboard with many reads and a busy ingestion pipeline have different tradeoffs. Keep the index when measurements justify it, and review it as query patterns change. An index is a maintained data structure, not a free acceleration switch." },
    ],
    source: { title: "PostgreSQL: using EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html" },
  },
  {
    id: "fastapi-async-io",
    title: "FastAPI: async is about waiting",
    preview: "Understand the difference between waiting for an API response and spending CPU time on a model prediction.",
    category: "Backend", tags: ["Python", "FastAPI", "Concurrency"],
    sections: [
      { heading: "Identify what the endpoint does", text: "An endpoint that waits for a network response has a different bottleneck from one running a long calculation. Async code can yield while awaiting compatible I/O. Marking a function async does not automatically make its work non-blocking or run CPU-heavy inference in parallel." },
      { heading: "Match the library to the endpoint", text: "Use async def when calling an awaitable library. A regular def path operation is run by FastAPI in an external thread pool. Calling an ordinary blocking helper directly inside async def does not automatically move that helper into the pool.", code: "@app.get('/summary')\nasync def summary():\n    # fetch_summary must be an async I/O function.\n    result = await fetch_summary()\n    return {'summary': result}" },
      { heading: "Give expensive work a separate plan", text: "For a slow inference job, decide how users will receive the result. A queued job with a status endpoint can be a useful design when requests should not stay open. Measure response latency and concurrency under realistic load before deciding whether threads, worker processes, or a dedicated model service fit the workload." },
    ],
    source: { title: "FastAPI: concurrency and async / await", url: "https://fastapi.tiangolo.com/async/" },
  },
  {
    id: "react-derived-state",
    title: "React: a filtered list does not need an Effect",
    preview: "Keep the search query in state and derive the results during rendering to avoid a second synchronization problem.",
    category: "Frontend", tags: ["React", "State", "Components"],
    sections: [
      { heading: "Keep the source of truth small", text: "A searchable project list has two inputs: projects and a search query. The visible list follows from those inputs. Saving that list in another state variable creates a second value to keep synchronized. Calculate it during rendering instead of scheduling an Effect that writes the filtered result back into state." },
      { heading: "Express the relationship directly", text: "Store the editable query; calculate the results. When the inputs change, rendering calculates the new list. If filtering becomes measurably expensive, consider memoization as a performance tool rather than a requirement for correctness.", code: "const [query, setQuery] = useState('');\nconst normalized = query.trim().toLowerCase();\nconst visible = projects.filter(project =>\n  project.title.toLowerCase().includes(normalized)\n);" },
      { heading: "Use Effects for synchronization", text: "Effects are useful when a component must synchronize with an external system. Deriving a local list is different from subscribing to an external source. Before adding an Effect, identify the system being synchronized. If all the information already exists in props and state, a calculation may be enough." },
    ],
    source: { title: "React: You Might Not Need an Effect", url: "https://react.dev/learn/you-might-not-need-an-effect" },
  },
];

for (const post of POSTS) {
  post.sections.push(...(BLOG_DETAILS[post.id] || []));
}

export function readingTime(post: BlogPost) {
  const words = post.sections.reduce((total, section) => total + section.text.split(/\s+/).length + (section.code?.split(/\s+/).length || 0), 0);
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
