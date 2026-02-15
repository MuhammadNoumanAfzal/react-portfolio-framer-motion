import { HERO_CONTENT } from "../constants";
import profilePic from "../assets/kevinRushProfile.png";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.div
      className="border-b border-neutral-900 pb-4 lg:mb-35"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="flex flex-wrap items-center">
        {/* Left Content */}
        <motion.div
          className="w-full lg:w-1/2 px-4 lg:px-8"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h1
              className="pb-16 text-3xl sm:text-4xl font-thin tracking-tight lg:mt-16 lg:text-5xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Muhammad Nouman Afzal
            </motion.h1>
            <motion.span
              className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-4xl tracking-tight"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              FrontEnd Developer
            </motion.span>
            <motion.p
              className="my-2 max-w-md sm:max-w-lg lg:max-w-xl py-6 font-light tracking-tighter"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              {HERO_CONTENT}
            </motion.p>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="w-full lg:w-1/2 px-4 lg:px-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="flex justify-center lg:justify-end">
            <motion.img
              src={profilePic}
              alt="Profile pic"
              className="w-3/4 sm:w-1/2 lg:w-full max-w-sm lg:max-w-md rounded-full"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Hero;
