
import { motion } from 'framer-motion';
import styled from 'styled-components';
import profileImage from '../assets/ChatGPT Image Oct 22, 2025, 12_01_52 AM.png';

const AnimatedBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  z-index: 0;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    animation: wave 10s ease-in-out infinite;
  }

  .wave {
    position: absolute;
    width: 200%;
    height: 200%;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
    animation: waveMove 15s linear infinite;
  }

  .wave:nth-child(1) {
    top: -50%;
    left: -50%;
    animation-delay: 0s;
  }

  .wave:nth-child(2) {
    top: -30%;
    left: -30%;
    animation-delay: 5s;
  }

  .wave:nth-child(3) {
    top: -70%;
    left: -70%;
    animation-delay: 10s;
  }

  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    animation: particleFloat 12s ease-in-out infinite;
  }

  .particle:nth-child(4) {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }

  .particle:nth-child(5) {
    top: 50%;
    left: 80%;
    animation-delay: 3s;
  }

  .particle:nth-child(6) {
    top: 80%;
    left: 40%;
    animation-delay: 6s;
  }

  .particle:nth-child(7) {
    top: 30%;
    left: 60%;
    animation-delay: 9s;
  }

  @keyframes wave {
    0%, 100% {
      transform: scale(1) rotate(0deg);
      opacity: 0.5;
    }
    50% {
      transform: scale(1.2) rotate(180deg);
      opacity: 1;
    }
  }

  @keyframes waveMove {
    0% {
      transform: translate(-50%, -50%) scale(0);
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -50%) scale(2);
      opacity: 0;
    }
  }

  @keyframes particleFloat {
    0%, 100% {
      transform: translateY(0px) translateX(0px);
      opacity: 0.3;
    }
    50% {
      transform: translateY(-20px) translateX(10px);
      opacity: 1;
    }
  }
`;

const Home = () => {
  return (
    <motion.section
        id="home"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center px-5 pt-32 md:pt-25 pb-8 md:pb-0 overflow-x-hidden relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
      <AnimatedBackground>
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </AnimatedBackground>
      <motion.div
        className="flex-1 flex justify-center items-center sticky top-0 relative z-10"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <motion.img
          src={profileImage}
          alt="Profile"
          className="max-w-full h-auto rounded-full object-cover"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </motion.div>
      <motion.div
        className="flex-1 flex flex-col justify-center items-start md:pl-10 relative z-10"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <motion.h1
          className="text-3xl md:text-5xl mb-5 text-[#97affd]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          Hi, I'm Basem Aymn
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl leading-relaxed mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          A passionate Frontend Developer specializing in HTML, CSS, JavaScript, React, and modern web technologies.
          I create responsive, interactive websites with beautiful design and powerful functionality using tools like Bootstrap, Tailwind, and Framer.
          Let's build something amazing together!
        </motion.p>
        <motion.button
          className="px-5 py-2.5 bg-[#97affd] text-white border-none rounded cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
        >
          View My Work
        </motion.button>
      </motion.div>
    </motion.section>
  );
};



export default Home;
