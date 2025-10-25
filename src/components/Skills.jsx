import React from 'react';
import { motion } from 'framer-motion';
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiBootstrap, SiTailwindcss, SiGit, SiGithub, SiFramer, SiStrapi } from 'react-icons/si';
import { MdDevices } from 'react-icons/md';
const Skills = () => {
  const categories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML', level: 95, icon: <SiHtml5 />, color: '#E34F26' },
        { name: 'CSS', level: 90, icon: <SiCss3 />, color: '#1572B6' },
        { name: 'JavaScript', level: 85, icon: <SiJavascript />, color: '#F7DF1E' },
        { name: 'React', level: 90, icon: <SiReact />, color: '#61DAFB' },
        { name: 'Bootstrap', level: 85, icon: <SiBootstrap />, color: '#7952B3' },
        { name: 'Tailwind CSS', level: 90, icon: <SiTailwindcss />, color: '#06B6D4' },
        { name: 'Responsive Design', level: 95, icon: <MdDevices />, color: '#6B7280' }
      ]
    },
    {
      title: 'Tools & Version Control',
      skills: [
        { name: 'Git', level: 90, icon: <SiGit />, color: '#F05032' },
        { name: 'GitHub', level: 85, icon: <SiGithub />, color: '#181717' },
        { name: 'Strapi', level: 80, icon: <SiStrapi />, color: '#2F2E8B' }
      ]
    },
    {
      title: 'Design & Animation',
      skills: [
        { name: 'Framer', level: 80, icon: <SiFramer />, color: '#000000' },
        { name: 'Framer Motion', level: 75, icon: '🎬', color: '#000000' }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.section
      id="skills"
      style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '100px 20px', display: 'flex', alignItems: 'center' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.h2
          style={{ fontSize: '2.5rem', marginBottom: '50px', textAlign: 'center', color: '#97affd' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>
        <motion.div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: '1px solid #e0e0e0' }}
              variants={categoryVariants}
              whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
              transition={{ duration: 0.3 }}
            >
              <motion.h3
                style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#333', textAlign: 'center' }}
                variants={skillVariants}
              >
                {category.title}
              </motion.h3>
              <motion.div
                style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
                variants={skillVariants}
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    style={{ display: 'flex', alignItems: 'center', gap: '15px' }}
                    variants={skillVariants}
                  >
                    <span style={{ fontSize: '1.5rem', color: skill.color }}>{skill.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <span style={{ fontSize: '1rem', fontWeight: '500', color: '#555' }}>{skill.name}</span>
                        <span style={{ fontSize: '0.9rem', color: '#97affd', fontWeight: 'bold' }}>{skill.level}%</span>
                      </div>
                      <div style={{ width: '100%', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                        <motion.div
                          style={{ height: '100%', background: 'linear-gradient(90deg, #97affd 0%, #667eea 100%)', borderRadius: '4px' }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1.5, delay: skillIndex * 0.1 + categoryIndex * 0.2 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;
