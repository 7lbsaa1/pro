import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="تواصل معي" className="py-24 bg-slate-900 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">هل لديك مشروع جاهز للإنطلاق؟</h2>
        <p className="text-gray-400 mb-10">دعنا نتحدث حول كيف يمكنني مساعدتك في بناء منصتك الرقمية القادمة.</p>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-slate-950 p-8 rounded-3xl border border-white/10 shadow-2xl"
        >
          <form className="flex flex-col gap-4 text-right" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-gray-400 text-sm block mb-2">الاسم الكريم</label>
              <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="احمد محمد" />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">البريد الإلكتروني</label>
              <input type="email" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="name@example.com" />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">تفاصيل المشروع</label>
              <textarea rows="4" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="اشرح باختصار فكرة موقعك..."></textarea>
            </div>
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold hover:opacity-90 transition-opacity mt-4">
              إرسال الرسالة الآن
            </button>
          </form>
        </motion.div>
        
        <p className="mt-16 text-sm text-gray-600">
          © {new Date().getFullYear()} جميع الحقوق محفوظة. تم التطوير بكل شغف.
        </p>
      </div>
    </section>
  );
};

export default Contact;