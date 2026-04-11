"use client";

import { useState, useEffect } from "react";
import { Terminal, Play, CheckCircle2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const codeSnippet = `function defeatBoss(player, boss) {
  if (player.power > boss.defense) {
    player.gainXP(500);
    return "Boss Defeated!";
  } else {
    return "Try upgrading your gear.";
  }
}

// Execute attack
defeatBoss(hero, finalBoss);`;

export default function LiveCodeTerminal() {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isSolved, setIsSolved] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    let i = 0;
    if (isTyping) {
      const typingInterval = setInterval(() => {
        if (i < codeSnippet.length) {
          setDisplayedText(codeSnippet.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, 40); // Speed of typing

      return () => clearInterval(typingInterval);
    }
  }, [isTyping]);

  const handleRunCode = () => {
    if (!isTyping) {
      setIsSolved(true);
    }
  };

  const handleReset = () => {
    setIsSolved(false);
    setDisplayedText("");
    setIsTyping(true);
  };

  return (
    <section className="w-full py-24 px-4 bg-background max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
      
      {/* Left Side: Context/Text */}
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-500 font-game text-sm border-2 border-yellow-500/50">
          <Terminal size={16} /> Daily Challenge
        </div>
        <h2 className="font-game text-4xl md:text-5xl font-bold leading-tight">
          Learn By <span className="text-primary">Solving</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-md">
          Stop watching boring tutorials. Jump straight into the editor, write real code, defeat bosses, and earn XP to level up your developer profile.
        </p>
        
        {/* Real CTA */}
        <Button variant="pixel" className="font-game text-xl px-8 py-6 shadow-[4px_4px_0px_#000] mt-4">
          START CODING NOW
        </Button>
      </div>

      {/* Right Side: Interactive Terminal UI */}
      <div className="flex-1 w-full max-w-lg">
        <div className="border-4 border-black rounded-xl overflow-hidden bg-zinc-950 shadow-[8px_8px_0px_#000]">
          
          {/* Terminal Header */}
          <div className="bg-zinc-900 border-b-4 border-black px-4 py-3 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 border border-black"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500 border border-black"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 border border-black"></div>
            </div>
            <p className="font-mono text-xs text-zinc-500">boss_fight.js</p>
          </div>

          {/* Terminal Body */}
          <div className="p-6 h-[250px] relative text-left">
            <pre className="font-mono text-sm md:text-base text-green-400 whitespace-pre-wrap">
              <code>
                {displayedText}
                {/* Blinking Cursor */}
                <span className="animate-pulse bg-green-400 text-green-400 ml-1">_</span>
              </code>
            </pre>

            {/* Success Overlay */}
            {isSolved && (
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 backdrop-blur-sm animate-in fade-in zoom-in duration-300">
                <Trophy size={48} className="text-yellow-400 mb-4 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                <h3 className="font-game text-2xl text-white mb-2 shadow-black">QUEST COMPLETE!</h3>
                <p className="font-mono text-green-400 font-bold mb-6">+500 XP EARNED</p>
                <Button onClick={handleReset} variant="outline" className="font-game border-2 border-white text-white hover:bg-white hover:text-black">
                  PLAY AGAIN
                </Button>
              </div>
            )}
          </div>

          {/* Terminal Footer / Controls */}
          <div className="bg-zinc-900 border-t-4 border-black p-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs">
              <CheckCircle2 size={14} className="text-green-500" />
              <span>Tests passed: 3/3</span>
            </div>
            
            <Button 
              onClick={handleRunCode}
              disabled={isTyping || isSolved}
              className={`font-game border-2 border-black shadow-[2px_2px_0px_#000] ${
                !isTyping && !isSolved 
                  ? "bg-yellow-400 text-black hover:bg-yellow-500 hover:-translate-y-0.5 active:translate-y-0 shadow-[4px_4px_0px_#000]" 
                  : "bg-zinc-700 text-zinc-500 cursor-not-allowed opacity-50"
              }`}
            >
              <Play size={16} className="mr-2" /> RUN CODE
            </Button>
          </div>

        </div>
      </div>

    </section>
  );
}