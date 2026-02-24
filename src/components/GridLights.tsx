import { useEffect, useRef, useState } from "react";

const Box = ({
  id,
  list,
  setList,
}: {
  id: string;
  list: string[];
  setList: React.Dispatch<React.SetStateAction<string[]>>;
}) => {
  return (
    <div
      onClick={() => {
        if (!list.includes(id)) {
          setList([...list, id]);
        }
      }}
      style={{
        width: "100px",
        height: "100px",
        margin: "16px",
        backgroundColor: list.includes(id) ? "green" : "",
        border: "1px solid black",
      }}
    ></div>
  );
};

const GridLights = () => {
  const [list, setList] = useState<string[]>([]);
  const intervalRef = useRef<number | null>(null);
  useEffect(() => {
    if (list.length === 8) {
      intervalRef.current = setInterval(() => {
        setList((p) => {
          if (p.length === 0 && intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          return p.slice(0, p.length - 1);
        });
      }, 500);
    }
  }, [list]);

  return (
    <div style={{ width: "400px" }}>
      <div style={{ display: "flex" }}>
        <Box id="1" list={list} setList={setList} />
        <Box id="2" list={list} setList={setList} />
        <Box id="3" list={list} setList={setList} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Box id="4" list={list} setList={setList} />
        {/* <Box color="" /> */}
        <Box id="6" list={list} setList={setList} />
      </div>

      <div style={{ display: "flex" }}>
        <Box id="7" list={list} setList={setList} />
        <Box id="8" list={list} setList={setList} />
        <Box id="9" list={list} setList={setList} />
      </div>
    </div>
  );
};

export default GridLights;
