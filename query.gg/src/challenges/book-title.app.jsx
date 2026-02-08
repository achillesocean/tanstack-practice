import { useQuery } from "@tanstack/react-query";

function Book() {
  const { data } = useQuery({
    queryKey: ["book"],
    queryFn: () => Promise.resolve("The Great Gatsby"),
  });
  // how are we able to disjoint useQuery from the query client? how does it know which query client to use?
  return (
    <div>
      <header>
        <h1>
          <span>Query Library</span>
        </h1>
      </header>
      <main>
        <h2>{data}</h2>
      </main>
    </div>
  );
}

export default function App() {
  return <Book />;
}
