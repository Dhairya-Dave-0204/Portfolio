import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ExternalLink from "@/components/common/ExternalLink";
import { profile } from "@/data/profile";

const nodes = [
  ["Interfaces", 50, 40],
  ["Backend", 230, 120],
  ["Data", 90, 210],
  ["Intelligence", 270, 285],
];

export default function Hero() {
  return (
    <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[3fr_2fr]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-mute">Hello, I'm</p>
        <h1>
          {profile.name}
          <span className="text-acc">.</span>
        </h1>
        <p className="mt-4 font-display text-xl">{profile.role}</p>
        <p className="mt-3 text-acc">{profile.tagline}</p>
        <p className="my-6 max-w-md text-mute">{profile.statement}</p>
        <Link className="btn mr-6" to="/projects">
          Explore my work
        </Link>
        <Link className="link mr-6" to="/resume">
          View resume
        </Link>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      </motion.div>
      <svg
        viewBox="0 0 320 320"
        className="w-full max-w-sm fill-ink font-mono text-sm"
        role="img"
        aria-label="Interfaces, backend, data and intelligence, connected"
      >
        <path
          d="M50 40H230V120H90V210H270V285"
          fill="none"
          stroke="var(--acc)"
          strokeWidth="1.5"
        />
        {nodes.map(([label, x, y]) => (
          <g key={label}>
            <circle cx={x} cy={y} r="5" fill="var(--acc)" />
            <text x={x} y={y + 24} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
