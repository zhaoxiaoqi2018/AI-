import { motion } from 'motion/react';
import { Search, Filter, Grid, Wrench, FileText, GraduationCap, Layers, ChevronLeft, ChevronRight, Star, ExternalLink, PlayCircle, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const categories = [
  { name: '全部资源', icon: Grid, active: true },
  { name: '工具', icon: Wrench },
  { name: '论文', icon: FileText },
  { name: '教程', icon: GraduationCap },
  { name: '框架', icon: Layers },
];

const resources = [
  {
    title: "Lumina Diffusion v4",
    category: "工具",
    desc: "下一代潜扩散模型，针对高保真建筑可视化和神经渲染进行了优化。",
    tags: ["生成式", "开源"],
    icon: "auto_awesome",
    color: "text-tertiary"
  },
  {
    title: "神经反馈循环",
    category: "论文",
    desc: "关于封闭环境下递归自我改进大语言模型稳定性的综合研究论文。",
    tags: ["安全", "研究"],
    icon: "menu_book",
    color: "text-primary"
  },
  {
    title: "微调 Llama 3",
    category: "教程",
    desc: "在消费级硬件上使用 LoRA 进行参数高效微调 (PEFT) 的分步指南。",
    tags: ["技术", "Llama"],
    icon: "model_training",
    color: "text-secondary"
  },
  {
    title: "Synthetix Core",
    category: "框架",
    desc: "构建去中心化 AI 代理的骨干框架。具有高度模块化的架构，专注于隐私优先的推理。",
    tags: ["生态系统", "DevOps"],
    icon: "hub",
    color: "text-on-surface"
  },
  {
    title: "量子基准测试器",
    category: "工具",
    desc: "一个专门的套件，用于测试 AI 模型针对未来量子解密标准的性能。",
    tags: ["实验性", "安全"],
    icon: "science",
    color: "text-error"
  }
];

export default function Catalog() {
  return (
    <div className="pt-28 min-h-screen max-w-[1920px] mx-auto px-6 md:px-10 pb-20">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-28 space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6 font-headline">存档类别</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <button className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                      cat.active 
                        ? "bg-surface-container-high text-primary font-bold" 
                        : "hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                    )}>
                      <cat.icon className="w-5 h-5" />
                      <span className="text-sm font-headline">{cat.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-tertiary/5 border border-outline-variant/10">
              <p className="text-xs text-on-surface-variant leading-relaxed">
                在寻找特定内容？我们的神经索引每 6 小时更新一次最新的 AI 突破。
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="flex-1 space-y-10">
          {/* Header & Search */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-headline font-bold tracking-tighter mb-4">资源目录</h1>
              <p className="text-on-surface-variant text-lg">精心策划的 AI 资产、研究和技术原语生态系统。</p>
            </div>
            <div className="relative w-full lg:max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-outline group-focus-within:text-tertiary transition-colors" />
              <input 
                type="text" 
                placeholder="搜索神经存档..." 
                className="w-full bg-surface-container-lowest border-none py-4 pl-12 pr-4 rounded-xl text-on-surface placeholder:text-outline focus:ring-0 focus:border-b-2 focus:border-tertiary transition-all"
              />
            </div>
          </div>

          {/* Filters & Sorting */}
          <div className="flex flex-wrap items-center gap-4 py-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high text-xs font-bold uppercase tracking-wider text-on-surface">
              <Filter className="w-3.5 h-3.5" />
              筛选
            </button>
            <div className="h-4 w-[1px] bg-outline-variant/30 mx-2"></div>
            <span className="text-xs font-label uppercase tracking-widest text-outline">排序:</span>
            <button className="text-xs font-bold text-primary flex items-center gap-1">
              最新发布 <ChevronLeft className="w-3.5 h-3.5 rotate-270" />
            </button>
          </div>

          {/* Bento Grid Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {resources.map((res, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-surface-container-low hover:bg-surface-container-high transition-all duration-300 p-8 rounded-xl flex flex-col h-full border border-transparent hover:border-primary/10"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={cn("w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center", res.color)}>
                    {/* Placeholder for dynamic icon */}
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-tighter">
                    {res.category}
                  </span>
                </div>
                <h3 className="text-xl font-headline font-bold mb-3 text-on-surface">{res.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">
                  {res.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {res.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold tracking-widest text-outline bg-surface-container-lowest px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 rounded-lg bg-surface-container-highest text-primary font-bold text-sm hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2">
                  {res.category === "教程" ? "开始学习" : "查看详情"}
                  {res.category === "教程" ? <PlayCircle className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </motion.div>
            ))}

            {/* Promotion Card */}
            <div className="relative bg-primary-container p-8 rounded-xl flex flex-col justify-center overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                <Star className="w-[120px] h-[120px]" />
              </div>
              <h3 className="text-2xl font-headline font-black text-on-primary-container mb-4 relative z-10 leading-none">为存档做出贡献</h3>
              <p className="text-on-primary-container/80 text-sm mb-6 relative z-10">
                帮助我们策划未来。提交高质量工具或论文，赢取策展人身份并解锁精英中心功能。
              </p>
              <button className="w-fit px-6 py-2 bg-on-primary-container text-primary-container rounded-lg font-bold text-sm relative z-10 hover:shadow-xl transition-all">
                提交资源
              </button>
            </div>
          </div>

          {/* Pagination */}
          <div className="pt-12 flex justify-center">
            <div className="flex items-center gap-4 bg-surface-container-low px-6 py-3 rounded-full">
              <button className="text-outline hover:text-primary transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm font-bold text-primary font-headline">01</span>
              <span className="text-sm font-bold text-outline font-headline">02</span>
              <span className="text-sm font-bold text-outline font-headline">03</span>
              <span className="text-sm font-bold text-outline font-headline">...</span>
              <span className="text-sm font-bold text-outline font-headline">12</span>
              <button className="text-outline hover:text-primary transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
