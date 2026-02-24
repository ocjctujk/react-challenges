import { useEffect, useRef, useState } from "react";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<null | number>(null);

  useEffect(() => {
    progressRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (progressRef.current) clearInterval(progressRef.current);
          return 100;
        }
        return p + 10;
      });
    }, 80);

    // cleanup
    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, []);

  return (
    <>
      <h1>Progress bar</h1>
      <input type="range" value={progress} readOnly min={0} max={100} />{" "}
      {progress} %
    </>
  );
}
