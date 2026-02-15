import { EDUCATION } from "../constants";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
      <h1 className="my-20 text-center text-4xl">Education</h1>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {EDUCATION.map((education, index) => (
          <motion.div
            key={index}
            className="mb-9 flex flex-wrap lg:justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.3 }}
          >
            <div className="flex items-center w-full lg:w-1/2">
              <div className="w-1/4">
                <p className="text-sm text-neutral-400">{education.year}</p>
              </div>
              <div className="flex flex-col ml-4 w-3/4">
                <h6 className="font-semibold mb-2">
                  {education.degree} -
                  <span className="text-sm text-purple-400">
                    {education.institution}
                  </span>
                </h6>
                <p className="text-sm text-neutral-400">
                  {education.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Education;
