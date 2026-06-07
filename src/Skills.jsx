import React from 'react';
import { motion } from 'framer-motion';
import { DiReact, DiHtml5, DiCss3, DiFirebase, DiGit } from 'react-icons/di';
import { SiTailwindcss, SiGooglecloud } from 'react-icons/si';

const skills = [
  { name: 'React.js', icon: <DiReact className="text-cyan-400" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-400" /> },
  { name: 'Firebase', icon: <DiFirebase className="text-amber-500" /> },
  { name: 'HTML5 & CSS3', icon: <DiHtml5 className="text-orange-500" /> },
  { name: 'SEO & Search Console', icon: <SiGooglecloud className="text-blue-500" /> },
  { name: 'Git & Platforms Management', icon: <DiGit className="text-red-500" /> },
];

const Skills = () => {
  return (
    <section id="المهارات" className="py-24 bg-slate-950">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">الأدوات والتقنيات</h2>
          <p className="text-gray-400 mt-2">الأسلحة البرمجية التي أستخدمها لإنتاج مواقع خارقة</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.03)' }}
              className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col items-center text-center gap-4"
            >
              <div className="text-5xl">{skill.icon}</div>
              <span className="text-white font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;