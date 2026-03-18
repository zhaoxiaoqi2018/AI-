import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Verified, Coins, Calendar, ExternalLink, Lock, FileText } from 'lucide-react';

const members = [
  {
    name: "Elena Voss",
    role: "视觉合成专家",
    desc: "Elena 开创了我们最新画廊中使用的“颗粒感写实”提示词框架。",
    img: "https://picsum.photos/seed/elena/400/400"
  },
  {
    name: "Marcus Thorne",
    role: "神经逻辑师",
    desc: "我们开源提示词工程文档的主要贡献者。",
    img: "https://picsum.photos/seed/marcus/400/400"
  },
  {
    name: "Lila Reyes",
    role: "编辑总监",
    desc: "负责策划每月的《神经简报》刊物。",
    img: "https://picsum.photos/seed/lila/400/400"
  },
  {
    name: "Chen Wei",
    role: "界面架构师",
    desc: "重新设计了我们的社区投票系统，以实现更好的共识映射。",
    img: "https://picsum.photos/seed/chen/400/400"
  }
];

export default function Community() {
  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="px-6 md:px-10 max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-6 font-label">集体智慧</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8 font-headline">
              思想<br/><span className="text-tertiary">汇聚之地。</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-md leading-relaxed mb-10 font-body">
              加入由 AI 研究员、数字策展人和前瞻性创作者组成的私密圣地，共同构建未来的神经景观。
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold font-headline flex items-center gap-2 hover:shadow-[0_0_20px_rgba(41,98,255,0.4)] transition-all">
                申请加入
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-surface-container-high text-primary px-8 py-4 rounded-xl font-bold font-headline hover:bg-surface-container-highest transition-colors">
                查看路线图
              </button>
            </div>
          </motion.div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full group-hover:bg-primary/20 transition-all duration-700"></div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZnco4_-zmljXz-twgCakWcHJWhp0i2KNrAEhXyb61pMbgxur6D0P19X6wkNTxexO6wA7Iim7Exg65oCXcl4EaquRI4Ms_numd9EvE2rUnCYgncjHU_kNCM5Gg1d_nAjXYwniBXz78hhqDpKVjPieWr3iLigLdtLt_QI1r6vo05OYy8FntYIj8deU2ioV22MVW9WrCC6xZx0Z1UvUtnfi-WeD4cHkmfZNrkrgwv5HBNY8Dv50VViAOueINDOeV73na3ne_1JCTSURg" 
              alt="社区头脑风暴会议" 
              className="relative rounded-3xl w-full aspect-square object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Why Join Bento Grid */}
      <section className="bg-surface-container-low py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4 font-headline">为什么加入我们？</h2>
            <p className="text-on-surface-variant font-body">获取独家资产、参与协作研究，并与顶级从业者建立网络。</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-surface-container p-10 rounded-3xl group hover:bg-surface-container-high transition-all">
              <MessageSquare className="w-10 h-10 text-tertiary mb-6" />
              <h3 className="text-2xl font-bold mb-4 font-headline">研究联合体</h3>
              <p className="text-on-surface-variant font-body leading-relaxed mb-8">参与专注于 LLM 编排、AI 伦理框架和神经架构的私人研究小组。我们的成员合作编写设定行业标准的白皮书。</p>
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/member${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-surface" referrerPolicy="no-referrer" />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-surface bg-surface-container-highest flex items-center justify-center text-xs font-bold">+12</div>
              </div>
            </div>
            <div className="bg-primary-container p-10 rounded-3xl flex flex-col justify-between">
              <div>
                <Verified className="w-10 h-10 text-on-primary-container mb-6" />
                <h3 className="text-2xl font-bold mb-4 font-headline text-on-primary-container">精英认证</h3>
                <p className="text-on-primary-container/80 font-body leading-relaxed">每位成员都经过技术实力和贡献质量的审核，确保高信噪比的环境。</p>
              </div>
              <button className="mt-8 text-on-primary-container font-bold flex items-center gap-2 group">
                了解更多 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="bg-surface-container p-10 rounded-3xl group hover:bg-surface-container-high transition-all">
              <Coins className="w-10 h-10 text-secondary mb-6" />
              <h3 className="text-2xl font-bold mb-4 font-headline">资源中心</h3>
              <p className="text-on-surface-variant font-body">访问 500+ 高级提示词模板、架构图和仅限成员使用的策展工具包。</p>
            </div>
            <div className="md:col-span-2 bg-surface-container-highest p-10 rounded-3xl flex items-center gap-10">
              <div className="hidden sm:block">
                <img src="https://picsum.photos/seed/tech/200/200" className="w-32 h-32 rounded-2xl object-cover grayscale opacity-50" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 font-headline text-tertiary">独家访问</h3>
                <p className="text-on-surface-variant font-body">提前体验合作伙伴的 AI 工具，并参加每月的 Neural Curator 工作坊。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Channels & Events Split */}
      <section className="px-6 md:px-10 py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Channels */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold mb-8 font-headline">神经中枢</h2>
            <div className="space-y-4">
              <div className="bg-surface-container p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-surface-container-high transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#5865F2]/20 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-[#5865F2]" />
                  </div>
                  <div>
                    <h4 className="font-bold font-headline">Discord 终端</h4>
                    <p className="text-xs text-on-surface-variant font-body">实时协作与支持</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
              </div>
              <div className="bg-surface-container p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-surface-container-high transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-tertiary/20 flex items-center justify-center">
                    <Network className="w-6 h-6 text-tertiary" />
                  </div>
                  <div>
                    <h4 className="font-bold font-headline">飞书枢纽</h4>
                    <p className="text-xs text-on-surface-variant font-body">项目文档与维基</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
              </div>
              <div className="bg-surface-container p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-surface-container-high transition-all opacity-60">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-on-surface-variant/20 flex items-center justify-center">
                    <Lock className="w-6 h-6 text-on-surface-variant" />
                  </div>
                  <div>
                    <h4 className="font-bold font-headline">Neural API (内测)</h4>
                    <p className="text-xs text-on-surface-variant font-body">2024 年第四季度推出</p>
                  </div>
                </div>
                <Lock className="w-5 h-5 text-on-surface-variant" />
              </div>
            </div>
          </div>
          {/* Events */}
          <div className="lg:col-span-7">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold font-headline">近期活动</h2>
              <button className="text-primary text-sm font-bold flex items-center gap-1 font-body">日历视图 <Calendar className="w-4 h-4" /></button>
            </div>
            <div className="space-y-6">
              {[
                { date: "10月12日 • 18:00 UTC", title: "神经架构大师班", desc: "深入探讨针对编辑风格的自定义 LoRA 训练。", active: true },
                { date: "10月24日 • 14:00 UTC", title: "成员作品展：Vol. 04", desc: "社区亮点展示：‘神经制图师’项目。", active: false }
              ].map((event, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-primary/20 hover:border-primary transition-colors py-2 group">
                  <div className={cn(
                    "absolute -left-[5px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full",
                    event.active ? "bg-primary shadow-[0_0_10px_#b6c4ff]" : "bg-primary/40"
                  )}></div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className={cn("font-bold text-xs uppercase tracking-widest font-label mb-1", event.active ? "text-tertiary" : "text-on-surface-variant")}>{event.date}</p>
                      <h4 className="text-xl font-bold font-headline group-hover:text-primary transition-colors">{event.title}</h4>
                      <p className="text-on-surface-variant text-sm font-body">{event.desc}</p>
                    </div>
                    <button className="px-6 py-2 rounded-xl bg-surface-container-high border border-outline-variant/10 text-sm font-bold hover:bg-primary hover:text-on-primary transition-all font-headline">预约</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Member Spotlights */}
      <section className="bg-surface-container-low py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-headline text-center">架构师风采</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member, i) => (
              <div key={i} className="bg-surface-container rounded-3xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                <div className="h-48 overflow-hidden relative">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-60"></div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-lg font-headline">{member.name}</h4>
                  <p className="text-primary text-xs font-bold uppercase tracking-tighter mb-4 font-label">{member.role}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed font-body">{member.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center bg-surface-bright/60 backdrop-blur-xl p-16 rounded-[3rem] border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-tertiary/10 blur-[100px] rounded-full"></div>
          <h2 className="text-5xl font-bold mb-6 font-headline relative z-10 leading-tight">准备好共同策划 <br/>AI 的未来了吗？</h2>
          <p className="text-on-surface-variant mb-12 max-w-lg mx-auto font-body relative z-10">我们的录取周期现已开放。请在下方选择您的路径以开始入职流程。</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container px-10 py-5 rounded-2xl font-bold font-headline flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all">
              <FileText className="w-5 h-5" />
              申请加入
            </button>
            <button className="bg-[#5865F2] text-white px-10 py-5 rounded-2xl font-bold font-headline flex items-center justify-center gap-3 hover:bg-[#4752c4] hover:scale-105 active:scale-95 transition-all">
              <MessageSquare className="w-5 h-5" />
              加入 Discord
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
