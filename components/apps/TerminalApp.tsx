"use client";

import { useState, useEffect, useRef } from 'react';

// FILESYSTEM MOCK
const FILES: Record<string, string> = {
  "about.txt": "Utkarsh | Full Stack Engineer | IIIT Guwahati '26\nPassionate about Scalable Systems, Next.js, and C++.",
  "skills.json": JSON.stringify({
    languages: ["C++", "TypeScript", "Python", "Java", "SQL"],
    frontend: ["Next.js", "React", "TailwindCSS"],
    backend: ["Node.js", "Express", "Prisma", "PostgreSQL"],
    tools: ["Git", "Docker", "Wireshark"]
  }, null, 2),
  "contact.md": "Email: utkarsh22b@iiitg.ac.in\nGitHub: github.com/Utkarsh7707\nLinkedIn: linkedin.com/in/utkarsh",
  "secret.txt": "ACCESS DENIED. ENCRYPTED CONTENTS."
};

const TerminalApp = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ cmd: string; output: string }[]>([]);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // 1. Auto-scroll to bottom whenever history changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // 2. Command Handler
  const handleCommand = (cmd: string) => {
    const rawCmd = cmd.trim();
    const args = rawCmd.split(" ");
    const command = args[0].toLowerCase();
    let response = "";

    switch (command) {
      case "help":
        response = "Available commands:\n  whoami, about, skills, projects, contact\n  ls, cat [file], clear, date\n  sudo, echo [text]";
        break;
        
      case "whoami":
        response = "visitor@portfolio-os";
        break;

      case "about":
        response = "Utkarsh | B.Tech CSE @ IIIT Guwahati\nSpecializing in High-Performance Systems & Full Stack SaaS.\nAchieved 500+ LeetCode Solves & Tata Imagination Semi-Finalist.";
        break;
        
      case "skills":
        response = "--- TECHNICAL ARSENAL ---\n\n[LANGUAGES] :: C, C++, Java, Python, TypeScript, SQL\n[FRAMEWORKS] :: React, Next.js, Express.js, Tailwind\n[BACKEND]    :: Node.js, Prisma, Mongoose, PostgreSQL, MongoDB\n[TOOLS]      :: Git, Wireshark, Postman, Vercel";
        break;
        
      case "projects":
        response = "1. E-Commerce SaaS (Next.js, Prisma, Stripe)\n2. ASHA Assist AI (RAG, LangChain, OpenAI)\n3. Brainly Second Brain (React, TypeScript, MongoDB)\n\nType 'cat [project_name]' is not supported yet, check the GUI 'Studio' app!";
        break;

      case "contact":
        response = "Email: sugam7212@gmail.com\nGitHub: github.com/Utkarsh7707";
        break;
        
      case "ls":
        response = Object.keys(FILES).join("   ");
        break;
        
      case "cat":
        const fileName = args[1];
        if (!fileName) response = "Usage: cat [filename]";
        else if (FILES[fileName]) response = FILES[fileName];
        else response = `cat: ${fileName}: No such file or directory`;
        break;

      case "clear":
      case "reboot": // Reboot now just clears the screen
        setHistory([]);
        return;

      case "date":
        response = new Date().toString();
        break;

      case "echo":
        response = args.slice(1).join(" ");
        break;

      case "sudo":
        response = "user is not in the sudoers file. This incident will be reported.";
        break;

      case "rm":
        if (args[1] === "-rf" && args[2] === "/") {
          response = "I'm sorry,I'm afraid I can't do that.";
        } else {
          response = "Permission denied.";
        }
        break;

      case "":
        response = "";
        break;

      default:
        response = `bash: ${command}: command not found`;
    }

    setHistory((prev) => [...prev, { cmd: rawCmd, output: response }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <div 
      className="h-full w-full bg-[#0d0d0d] text-[#33ff00] font-mono text-sm p-4 overflow-y-auto selection:bg-[#33ff00] selection:text-black"
      onClick={() => inputRef.current?.focus()}
      style={{ 
        fontFamily: '"Fira Code", monospace',
        textShadow: '0 0 2px rgba(51, 255, 0, 0.4)' // CRT Glow
      }}
    >
      {/* 1. Static Banner (Always Visible) */}
      <div className="opacity-70 mb-4">
        <pre className="text-[10px] sm:text-xs leading-none font-bold">
{`
 ____  ____  ____  ____  ____ 
(  _ \\(  _ \\(  _ \\(  _ \\(  _ \\
 )___/ )___/ )___/ )___/ )___/
(__)  (__)  (__)  (__)  (__)  
PORTFOLIO SHELL v2.0 [System Ready]
`}
        </pre>
        <p className="mt-2 text-xs text-gray-400">Type 'help' to initialize interaction.</p>
      </div>

      {/* 2. History Log */}
      <div className="flex flex-col gap-4">
          {history.map((entry, i) => (
            <div key={i}>
                <div className="flex gap-2">
                  <span className="text-blue-400 font-bold">➜</span>
                  <span className="text-purple-400 font-bold">~</span>
                  <span className="text-[#33ff00]">{entry.cmd}</span>
                </div>
                {entry.output && (
                  <div className="whitespace-pre-wrap text-[#cccccc] mt-1 pl-4 border-l-2 border-[#333]">
                      {entry.output}
                  </div>
                )}
            </div>
          ))}
      </div>

      {/* 3. Input Area */}
      <div className="flex gap-2 mt-4 items-center">
          <span className="text-blue-400 font-bold">➜</span>
          <span className="text-purple-400 font-bold">~</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-transparent outline-none border-none flex-1 text-[#33ff00] placeholder-gray-700 focus:ring-0 p-0"
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />
          {/* Blinking Cursor Block */}
          <div className="w-2.5 h-5 bg-[#33ff00] animate-pulse -ml-2" />
      </div>

      {/* Auto Scroll Anchor */}
      <div ref={bottomRef} />
    </div>
  );
};

export default TerminalApp;