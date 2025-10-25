import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import skillsImage from '../assets/ChatGPT Image Oct 22, 2025, 12_09_25 AM.png';

const About = () => {
  const [projectsCount, setProjectsCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);
  const [techCount, setTechCount] = useState(0);

  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const animateCount = (setter, target, duration) => {
        const increment = target / (duration / 50);
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setter(target);
            clearInterval(timer);
          } else {
            setter(Math.floor(current));
          }
        }, 50);
      };

      animateCount(setProjectsCount, 50, 3000);
      animateCount(setClientsCount, 25, 3000);
      animateCount(setTechCount, 15, 3000);
    }
  }, [isInView]);

  return (
    <motion.section
      id="about"
      className="min-h-screen bg-gray-100 flex flex-col md:flex-row items-center justify-center px-5 py-20 md:py-32"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="flex-1 flex justify-center items-center mb-10 md:mb-0 md:sticky md:top-20"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <img
          src={skillsImage}
          alt="Skills"
          className="max-w-full md:max-w-lg h-auto rounded-lg shadow-lg"
        />
      </motion.div>
      <motion.div
        className="flex-1 flex flex-col justify-center items-start md:pl-10"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-3xl md:text-5xl mb-8 text-[#97affd]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>
        <motion.p
          className="text-base md:text-lg leading-relaxed mb-6 text-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          I'm a passionate frontend developer with more than a year of experience in creating interactive and responsive web applications.
          My expertise focuses on modern frontend technologies like React, JavaScript, HTML, CSS, and design tools such as Framer.
          I believe in crafting beautiful, user-friendly interfaces that provide exceptional user experiences.
        </motion.p>
        <motion.p
          className="text-base md:text-lg leading-relaxed mb-8 text-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
        >
          Throughout my journey, I've built various projects including responsive websites, interactive components, and user-centric designs,
          always emphasizing clean code, performance, and intuitive design. I'm enthusiastic about exploring new frontend trends and
          enhancing my skills to deliver innovative solutions that delight users.
        </motion.p>
        <motion.div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          viewport={{ once: true }}
        >
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <h4 className="text-2xl md:text-3xl text-[#97affd] mb-2">1+</h4>
            <p className="text-sm md:text-base text-gray-600">Years of Experience</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <h4 className="text-2xl md:text-3xl text-[#97affd] mb-2">{projectsCount}+</h4>
            <p className="text-sm md:text-base text-gray-600">Projects Completed</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <h4 className="text-2xl md:text-3xl text-[#97affd] mb-2">{clientsCount}+</h4>
            <p className="text-sm md:text-base text-gray-600">Happy Clients</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <h4 className="text-2xl md:text-3xl text-[#97affd] mb-2">{techCount}+</h4>
            <p className="text-sm md:text-base text-gray-600">Technologies Mastered</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default About;
