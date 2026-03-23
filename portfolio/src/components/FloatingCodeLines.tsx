import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const codeSnippets = [
  "const app = express();",
  "npm install --save-dev",
  "git commit -m 'feat: add auth'",
  "async function init() { await setup(); }",
  "useEffect(() => { fetchData(); }, [])",
  "db.collection('users').find({})",
  "fetch('/api/v1/health')",
  "setState(prev => ({ ...prev, data }))",
  "interface AppProps { theme: string }",
  "return <Component {...props} />",
  "const [state, dispatch] = useReducer()",
  "await Promise.all([...tasks])",
];

interface FloatingLine {
  id: number;
  text: string;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export default function FloatingCodeLines() {
  const [lines, setLines] = useState<FloatingLine[]>([]);

  useEffect(() => {
    const generated = codeSnippets.map((text, i) => ({
      id: i,
      text,
      x: 3 + Math.random() * 90,
      y: 100 + Math.random() * 30,
      duration: 18 + Math.random() * 22,
      delay: Math.random() * 12,
    }));
    setLines(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {lines.map((line) => (
        <motion.div
          key={line.id}
          initial={{ y: `${line.y}vh`, x: `${line.x}vw`, opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 0.05, 0.07, 0.05, 0] }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute font-mono text-xs whitespace-nowrap"
          style={{ color: "#4a90d9" }}
        >
          {line.text}
        </motion.div>
      ))}
    </div>
  );
}
