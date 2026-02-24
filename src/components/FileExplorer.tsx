import { useState } from "react";

type Entry = {
  name: string;
  isFolder: boolean;
  content?: Entry[];
};

const data: Entry[] = [
  {
    name: "Introduction.md",
    isFolder: false,
  },
  {
    name: "My Computer",
    isFolder: true,
    content: [
      {
        name: "file2.txt",
        isFolder: false,
      },
      {
        name: "Pictures",
        isFolder: true,
        content: [
          { name: "photo1.png", isFolder: false },
          { name: "photo2.png", isFolder: false },
        ],
      },
    ],
  },
];

const EntryItem = ({ entry }: { entry: Entry }) => {
  const [open, setOpen] = useState(false);

  if (entry.isFolder) {
    return (
      <div style={{ marginLeft: "20px" }}>
        <div
          style={{ cursor: "pointer", userSelect: "none" }}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "📂" : "📁"} {entry.name}
        </div>

        {open && entry.content && (
          <div style={{ marginLeft: "20px" }}>
            {entry.content.map((child) => (
              <EntryItem key={child.name} entry={child} />
            ))}
          </div>
        )}
      </div>
    );
  } else {
    return <div style={{ marginLeft: "20px" }}>📄 {entry.name}</div>;
  }
};

const FileExplorer = () => {
  return (
    <div style={{ fontFamily: "monospace", fontSize: "32px" }}>
      <h1>File Explorer</h1>
      {data.map((entry) => (
        <EntryItem key={entry.name} entry={entry} />
      ))}
    </div>
  );
};

export default FileExplorer;
