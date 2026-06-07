import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="الرئيسية" className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden pt-20">
      {/* تأثير إضاءة خلفي (Glow Effect) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center px-6 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm mb-6 unique-badge"
        >
          <FaCode /> مبرمج ومطور واجهات مستخدم محترف
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight"
        >
          أصنع منصات رقمية <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            خارقة السرعة والجمال
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          متخصص في بناء تطبيقات ويب تفاعلية، سريعة الأداء، ومتوافقة مع محركات البحث باستخدام أحدث التقنيات الحديثة.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a href="#المشاريع" className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transform hover:-translate-y-0.5 transition-all">
            تصفح أعمالي
          </a>
          <a href="#تواصل معي" className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all">
            تواصل معي
          </a>
        </motion.div>

        {/* شبكات التواصل الاجتماعي */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex justify-center gap-6 text-2xl text-gray-500"
        >
          <a href="#" className="hover:text-white transition-colors"><FaGithub /></a>
          <a href="#" className="hover:text-cyan-400 transition-colors"><FaLinkedin /></a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;