import { RiReactjsLine } from "react-icons/ri";
import { FaHtml5 } from "react-icons/fa";
import { IoLogoCss3 } from "react-icons/io";
import { TbBrandJavascript } from "react-icons/tb";
import { SiTailwindcss } from "react-icons/si";
import { motion } from "framer-motion";

const bounceAnimation = {
  animate: {
    y: [0, -10, 0], // Moves up and down
  },
  transition: {
    duration: 2, // Time for one cycle
    repeat: Infinity, // Keeps repeating
    repeatType: "loop", // Loops continuously
    ease: "easeInOut", // Smooth bounce
  },
};

const Technology = () => {
  return (
    <div className="border-b border-neutral-800 pb-24">
      <motion.h1
        className="my-20 text-center text-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Technologies
      </motion.h1>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* HTML5 */}
        <motion.div
          className="rounded-2xl border-4 border-neutral-800 py-4 px-6"
          {...bounceAnimation}
          transition={{ ...bounceAnimation.transition, duration: 1.5 }}
        >
          <FaHtml5 className="text-7xl text-orange-500" />
        </motion.div>

        {/* CSS3 */}
        <motion.div
          className="rounded-2xl border-4 border-neutral-800 py-4 px-6"
          {...bounceAnimation}
          transition={{ ...bounceAnimation.transition, duration: 2 }}
        >
          <IoLogoCss3 className="text-7xl text-blue-500" />
        </motion.div>

        {/* JavaScript */}
        <motion.div
          className="rounded-2xl border-4 border-neutral-800 py-4 px-6"
          {...bounceAnimation}
          transition={{ ...bounceAnimation.transition, duration: 1.8 }}
        >
          <TbBrandJavascript className="text-7xl text-yellow-500" />
        </motion.div>

        {/* Tailwind CSS */}
        <motion.div
          className="rounded-2xl border-4 border-neutral-800 py-4 px-6"
          {...bounceAnimation}
          transition={{ ...bounceAnimation.transition, duration: 1.6 }}
        >
          <SiTailwindcss className="text-7xl text-teal-400" />
        </motion.div>

        {/* ReactJS */}
        <motion.div
          className="rounded-2xl border-4 border-neutral-800 py-4 px-6"
          {...bounceAnimation}
          transition={{ ...bounceAnimation.transition, duration: 2.2 }}
        >
          <RiReactjsLine className="text-7xl text-blue-300" />
        </motion.div>
      </div>
    </div>
  );
};

export default Technology;
