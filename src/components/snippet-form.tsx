import { desktopDir } from "@tauri-apps/api/path";
import { writeTextFile } from "@tauri-apps/plugin-fs";
import { FormEvent, SubmitEvent } from "react";

export const SnippetForm = () => {
  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    const desktopPath = await desktopDir();
    console.log(desktopPath);
    await writeTextFile(`${desktopPath}/taurifiles/text.txt`, "Hello");

    // await writeTextFile('file.txt', "Hello world", { baseDir: BaseDirectory.AppLocalData });
  };

  return (
    <form onSubmit={onSubmit}>
      <input type="text" placeholder="Write a Snippet" />
      <button>Save</button>
    </form>
  );
};
