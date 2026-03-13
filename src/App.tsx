import { SnippetForm } from "./components/snippet-form";
import { SnippentList } from "./components/snippet-list";
import { SnippentEditor } from "./components/snippet-editor";

function App() {
  return (
    <div className="h-screen text-white grid grid-cols-12">
      <div className="col-span-3 bg-zinc-950">
        <SnippetForm />
        <SnippentList />
      </div>

      <div className="col-span-9 bg-neutral-950 flex justify-center items-center">
        <SnippentEditor />
      </div>
    </div>
  );
}

export default App;
