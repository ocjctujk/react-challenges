import { useState } from "react";

type Entry = {
  id: string;
  name: string;
  isFolder: boolean;
  content?: Entry[];
};

const INITIAL_DATA: Entry[] = [
  {
    id: "1",
    name: "Introduction.md",
    isFolder: false,
  },
  {
    id: "2",
    name: "My Computer",
    isFolder: true,
    content: [
      {
        id: "3",
        name: "file2.txt",
        isFolder: false,
      },
      {
        id: "4",
        name: "Pictures",
        isFolder: true,
        content: [
          { id: "5", name: "wallpaper1.png", isFolder: false },
          { id: "6", name: "wallpaper2.png", isFolder: false },
          {
            id: "9",
            name: "Phone",
            isFolder: true,
            content: [
              { id: "7", name: "photo1.jpg", isFolder: false },
              { id: "8", name: "photo2.jpg", isFolder: false },
            ],
          },
        ],
      },
    ],
  },
];

const EntryItem = ({
  entry,
  handleAddFolder,
}: {
  entry: Entry;
  handleAddFolder(name: string, id: string): void;
}) => {
  const [open, setOpen] = useState(false);

  if (entry.isFolder) {
    return (
      <div style={{ marginLeft: "20px" }}>
        <div style={{ display: "flex" }}>
          <div
            style={{ cursor: "pointer", userSelect: "none" }}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? "📂" : "📁"} {entry.name}
          </div>
          <button
            onClick={() => {
              handleAddFolder("new folder", entry.id);
            }}
          >
            Add Folder
          </button>
          <button>Add File</button>
        </div>

        {open && entry.content && (
          <div style={{ marginLeft: "20px" }}>
            {entry.content.map((child) => (
              <EntryItem
                key={child.name}
                entry={child}
                handleAddFolder={handleAddFolder}
              />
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
  const [data, setData] = useState(INITIAL_DATA);

  // Recursive approach to find and add folder to particular key
  function handleAddFolder(name: string, id: string) {
    // Helper function that recursively searches and updates the tree
    const updateTree = (entries: Entry[]): Entry[] => {
      return entries.map((entry) => {
        // Found the target folder
        if (entry.id === id) {
          return {
            ...entry,
            content: [
              ...(entry.content || []),
              { id: Math.random().toString(), name: name, isFolder: true },
            ],
          };
        }
        // If it's a folder with content, recurse into it
        else if (entry.isFolder && entry.content) {
          return {
            ...entry,
            content: updateTree(entry.content),
          };
        }
        // Otherwise return entry unchanged
        else {
          return entry;
        }
      });
    };
    const updatedData = updateTree(data);
    setData(updatedData);
  }

  return (
    <div style={{ fontFamily: "monospace", fontSize: "32px" }}>
      <h1>File Explorer</h1>
      {data.map((entry) => (
        <EntryItem
          key={entry.id}
          entry={entry}
          handleAddFolder={handleAddFolder}
        />
      ))}
    </div>
  );
};

export default FileExplorer;
