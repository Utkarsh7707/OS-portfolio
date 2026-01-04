"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Matter from "matter-js";

// Import Icons
import { 
  SiCplusplus, SiNextdotjs, SiReact, SiTypescript, 
  SiNodedotjs, SiPrisma, SiMongodb, SiPostgresql, 
  SiTailwindcss, SiGit, SiLinux 
} from "react-icons/si";
import { FaNetworkWired } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Prisma", icon: SiPrisma, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "SQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "System Design", icon: FaNetworkWired, color: "#FFD700" },
  { name: "OS", icon: SiLinux, color: "#FCC624" },
];

const SkillMatrix = () => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skillElementsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Refs for cleanup
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const renderLoopRef = useRef<number | null>(null);
  const mouseRef = useRef<Matter.Mouse | null>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const Engine = Matter.Engine,
          Runner = Matter.Runner,
          Bodies = Matter.Bodies,
          Composite = Matter.Composite,
          Composites = Matter.Composites,
          Constraint = Matter.Constraint,
          Mouse = Matter.Mouse,
          MouseConstraint = Matter.MouseConstraint,
          Body = Matter.Body,
          Events = Matter.Events;

    // --- CONFIGURATION ---
    const engine = Engine.create({
      positionIterations: 10,
      velocityIterations: 10, 
    });
    engineRef.current = engine;
    const world = engine.world;
    engine.gravity.y = 1.0;

    const BOX_WIDTH = 170; 
    const BOX_HEIGHT = 60;

    const updateDimensions = () => {
        if (!containerRef.current || !canvasRef.current) return { width: 0, height: 0 };
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight;
        canvasRef.current.width = w;
        canvasRef.current.height = h;
        return { width: w, height: h };
    };

    let { width, height } = updateDimensions();

    // --- 1. THE ROPE ---
    const segments = 30; 
    const segmentWidth = width / segments;
    const ropeY = height * 0.4; 

    const bridge = Composites.stack(0, ropeY, segments, 1, 0, 0, (x: number, y: number) => {
      return Bodies.rectangle(x, y, segmentWidth, 20, { 
        label: "RopeSegment", 
        collisionFilter: { group: Body.nextGroup(true) }, 
        chamfer: { radius: 2 },
        friction: 0.5,
        restitution: 0,
        density: 0.05,
        render: { visible: false }
      });
    });

    Composites.chain(bridge, 0.5, 0, -0.5, 0, { 
      stiffness: 0.9, 
      length: 0, 
      damping: 0.1,
      render: { visible: false } 
    });

    const leftAnchor = Bodies.rectangle(0, ropeY, 50, 50, { isStatic: true, render: { visible: false } });
    const rightAnchor = Bodies.rectangle(width, ropeY, 50, 50, { isStatic: true, render: { visible: false } });

    Composite.add(world, [
      bridge,
      leftAnchor,
      rightAnchor,
      Constraint.create({ 
        bodyA: leftAnchor, bodyB: bridge.bodies[0], 
        pointB: { x: 0, y: 0 }, pointA: { x: 0, y: 0 }, length: 0, stiffness: 0.9 
      }),
      Constraint.create({ 
        bodyA: rightAnchor, bodyB: bridge.bodies[bridge.bodies.length - 1], 
        pointB: { x: 0, y: 0 }, pointA: { x: 0, y: 0 }, length: 0, stiffness: 0.9
      })
    ]);

    // --- 2. SKILL BOXES ---
    const skillBodies: Matter.Body[] = [];
    SKILLS.forEach((_) => {
      const x = (width / 2) + (Math.random() - 0.5) * (width * 0.8);
      const y = -Math.random() * 500 - 200;
      
      const body = Bodies.rectangle(x, y, BOX_WIDTH, BOX_HEIGHT, {
        label: "SkillBox",
        chamfer: { radius: 10 },
        friction: 0.8,      
        restitution: 0.4, 
        density: 0.005 
      });
      skillBodies.push(body);
    });
    Composite.add(world, skillBodies);

    // --- 3. WALLS ---
    const wallThickness = 100;
    const leftWall = Bodies.rectangle(0 - wallThickness/2, height/2, wallThickness, height * 5, { isStatic: true });
    const rightWall = Bodies.rectangle(width + wallThickness/2, height/2, wallThickness, height * 5, { isStatic: true });
    const ground = Bodies.rectangle(width/2, height + 300, width * 2, 100, { isStatic: true, label: "Ground" });
    Composite.add(world, [leftWall, rightWall, ground]);

    // --- 4. MOUSE & TOUCH CONTROL ---
    const mouse = Mouse.create(canvasRef.current);
    mouseRef.current = mouse;
    mouse.pixelRatio = window.devicePixelRatio || 1;

    // Remove wheel events to prevent scrolling interference on Desktop
    // We do NOT block touch events here because we handle them via CSS touch-action
    const mouseElement = mouse.element;
    mouseElement.removeEventListener("mousewheel", (mouse as any).mousewheel);
    mouseElement.removeEventListener("DOMMouseScroll", (mouse as any).mousewheel);
    mouseElement.removeEventListener("wheel", (mouse as any).mousewheel);
    mouseElement.removeEventListener("wheel", (mouse as any).mousewheel, { passive: false } as any);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: { stiffness: 0.2, render: { visible: false } }
    });
    
    // Prevent dragging boxes logic (Only drag rope)
    Events.on(mouseConstraint, "startdrag", () => {
      if (mouseConstraint.body && mouseConstraint.body.label === "SkillBox") {
        // @ts-ignore
        mouseConstraint.body = null;
      }
    });

    Composite.add(world, mouseConstraint);

    // --- 5. RENDER LOOP ---
    const runner = Runner.create();
    runnerRef.current = runner;
    Runner.run(runner, engine);

    const ctx = canvasRef.current.getContext("2d");

    const renderLoop = () => {
      if (!ctx || !canvasRef.current) return;

      ctx.clearRect(0, 0, width, height);

      // Draw Rope
      ctx.beginPath();
      const bodies = bridge.bodies;
      
      ctx.moveTo(0, ropeY);
      
      for (let i = 0; i < bodies.length - 1; i++) {
          const current = bodies[i].position;
          const next = bodies[i + 1].position;
          const xc = (current.x + next.x) / 2;
          const yc = (current.y + next.y) / 2;
          ctx.quadraticCurveTo(current.x, current.y, xc, yc);
      }
      
      const lastBody = bodies[bodies.length - 1];
      ctx.quadraticCurveTo(lastBody.position.x, lastBody.position.y, width, ropeY);

      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
      ctx.stroke();

      // Sync DOM Elements
      skillBodies.forEach((body, index) => {
        const el = skillElementsRef.current[index];
        if (el) {
          el.style.transform = `translate(${body.position.x - BOX_WIDTH/2}px, ${body.position.y - BOX_HEIGHT/2}px) rotate(${body.angle}rad)`;
          
          // --- UPDATED RESPAWN LOGIC ---
          // Check if below screen OR if it flew off to the sides
          if (
            body.position.y > height + 200 || 
            body.position.x < -100 || 
            body.position.x > width + 100
          ) {
             Body.setPosition(body, { 
               x: (width/2) + (Math.random()-0.5) * 200, 
               y: -100 // Start slightly above screen
             });
             // Kill momentum so it drops straight down
             Body.setVelocity(body, { x: 0, y: 0 });
             Body.setAngularVelocity(body, 0);
          }
        }
      });

      renderLoopRef.current = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    const handleResize = () => {
        if(!containerRef.current) return;
        const newWidth = containerRef.current.clientWidth;
        const newHeight = containerRef.current.clientHeight;

        width = newWidth;
        height = newHeight;
        
        if (canvasRef.current) {
            canvasRef.current.width = newWidth;
            canvasRef.current.height = newHeight;
        }

        // Update Mouse Pixel Ratio on resize (important for mobile rotation)
        if(mouseRef.current) {
           mouseRef.current.pixelRatio = window.devicePixelRatio || 1;
        }

        Body.setPosition(rightAnchor, { x: newWidth, y: ropeY });
        Body.setPosition(rightWall, { x: newWidth + 50, y: newHeight/2 });
        Body.setPosition(ground, { x: newWidth/2, y: newHeight + 300 });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (runnerRef.current) Runner.stop(runnerRef.current);
      if (engineRef.current) Engine.clear(engineRef.current);
      if (renderLoopRef.current) cancelAnimationFrame(renderLoopRef.current);
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-[80vh] min-h-[600px] bg-[#050505] overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="absolute top-12 left-0 w-full text-center z-10 pointer-events-none">
        <h2 className="text-md font-mono text-purple-300 uppercase tracking-[0.5em] mb-2">
          Technical Arsenal
        </h2>
        <p className="text-white/30 text-s">Drag the rope</p>
      </div>

      <div className="absolute inset-0 cursor-default active:cursor-grabbing">
        
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full z-20 block"
          // CRITICAL FOR MOBILE: 
          // 'touchAction: none' disables browser scrolling on the canvas, 
          // giving the drag physics full priority.
          style={{ touchAction: 'none' }} 
        />

        <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              ref={el => { skillElementsRef.current[i] = el; }}
              className="absolute top-0 left-0 w-[170px] h-[60px] select-none will-change-transform pointer-events-none"
            >
              <div className="relative w-full h-full bg-[#0a0a0a] border border-white/10 rounded-xl flex items-center justify-center gap-3 shadow-2xl overflow-hidden px-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50" />
                
                <skill.icon className="text-2xl relative z-10 shrink-0" style={{ color: skill.color }} />
                
                <span className="font-medium text-gray-200 text-sm relative z-10 tracking-wide whitespace-nowrap">
                  {skill.name}
                </span>

                <div className="absolute bottom-0 left-0 w-full h-[10px] bg-gradient-to-r from-purple-500/50 via-white/50 to-purple-500/50 opacity-0 group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default SkillMatrix;