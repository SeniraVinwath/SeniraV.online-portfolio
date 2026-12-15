import { useEffect, useState } from 'react';
import './jobTitleAnimator.css';

const JobTitleAnimator = () => {
  const roles = [
    "a Byte65 Co-founder",
    "a Final-year CS Undergraduate",
    "Ceyltra's Co-founder & CTO",
    "a Software Developer",
  ];
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    let swap;
    const timer = window.setInterval(() => {
      setFading(true);
      swap = window.setTimeout(() => {
        setIndex((value) => (value + 1) % roles.length);
        setFading(false);
      }, 500);
    }, 4000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, []);

  return <span className={fading ? 'job-title fade-out' : 'job-title fade-in'}>
    <b>{roles[index]}</b>
  </span>;
};

export default JobTitleAnimator;
