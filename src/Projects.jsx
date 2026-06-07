import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'منصة تعليمية تفاعلية',
    desc: 'موقع تعليمي متكامل للطلاب يحتوي على نظام لوحة تحكم إدارية، تشغيل فيديوهات مخصص، وإدارة المحتوى وسجلات الطلاب.',
    tech: ['React', 'Firebase', 'Tailwind CSS'],
    link: '#',
  },
  {
    title: 'منصة 7lbsaa الترفيهية والتعليمية',
    desc: 'منصة ويب سريعة مخصصة لمشاركة المحتوى التعليمي والترفيهي مع نظام حظر متقدم للمستخدمين ولوحة تحكم مرنة.',
    tech: ['HTML5', 'React', 'Firebase Auth'],
    link: '#',
  },
  {
    title: 'نظام إدارة البيانات والـ Dashboard',
    desc: 'لوحة تحكم إدارية مركزية لمتابعة أداء المواقع، السيو (SEO)، وإدارة بيانات المستخدمين بشكل لحظي.',
    tech: ['React', 'Google Console API', 'Tailwind'],
    link: '#',
  }
];

const Projects = () => {
  return (
    <section id="المشاريع" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">آخر المشاريع والأعمال</h2>
          <p className="text-gray-400 mt-2">منصات رقمية تم بناؤها بأعلى معايير الجودة والسرعة</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-slate-950 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/30 transition-all group"
            >
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>
              
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 border-t border-white/5 pt-4 text-gray-400">
                  <a href={project.link} className="flex items-center gap-1 hover:text-white text-sm"><FaExternalLinkAlt /> معاينة حية</a>
                  <a href="#" className="flex items-center gap-1 hover:text-white text-sm"><FaGithub /> الكود</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;