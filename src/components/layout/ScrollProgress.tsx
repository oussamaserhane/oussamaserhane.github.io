import { motion, useScroll } from 'framer-motion';
export function ScrollProgress(){ const {scrollYProgress}=useScroll(); return <motion.div aria-hidden className="fixed left-0 top-0 z-[80] h-[2px] w-full origin-left bg-orange-600" style={{scaleX:scrollYProgress}}/>;}
