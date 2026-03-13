import { ask, message } from "@tauri-apps/plugin-dialog";

export const SnippetForm = () => {
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        alert("Form submitted");
      }}
    >
      <input type="text" placeholder="Write a Snippet" />
      <button>Save</button>
    </form>
  );
};
