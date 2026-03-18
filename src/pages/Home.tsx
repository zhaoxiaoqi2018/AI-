import { motion } from 'motion/react';
import { ArrowRight, Database, BookOpen, Network, Key } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="px-6 md:px-10 max-w-[1920px] mx-auto mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/30 text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary shadow-[0_0_8px_#3cd7ff]"></span>
            重塑智能
          </div>
          <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tighter leading-[0.9] mb-8 text-on-surface">
            Neural Curator：<br/><span className="text-primary">AI 灵感策展</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed mb-10 font-light">
            您通往高保真 AI 智能的门户。我们汇集了全球最先进的研究、工具和社区洞察，为您提供一站式的数字化存档。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/catalog" className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold font-headline tracking-tight hover:shadow-[0_0_30px_-5px_#b6c4ff] transition-all">
              探索资源
            </Link>
            <button className="px-8 py-4 bg-surface-container-high text-on-surface rounded-xl font-bold font-headline tracking-tight hover:bg-surface-bright transition-all">
              查看研究
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-square rounded-[2rem] overflow-hidden bg-surface-container relative group">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQHNvwt9r_zNwzCMdSm-PD0YAmk0sE6fL6yjYcwnU37zSepMIGoqPHuWiXd3L2NQalRZilyIH60OH9_Pp3xlK7HVc8xuvLyBzFqx4dmSyfa-peUG0tuXlXdcTW12nFmvpLzGjgPxJjFgZT3k9O34YjojGRcFT9RyvFZSTB_UTch47YEDg5RjhqBg7B35erc-xG7wd7btx3U6qoCpEJWJNGTw2sE58_r5gsPWXlUAAyq_kmw3zP_fICOqIdcuTJmLPRQgKTRtEIypdN" 
              alt="神经网络抽象图" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-surface-bright/40 backdrop-blur-md rounded-2xl border border-white/5">
              <div className="text-xs font-bold text-tertiary mb-2 tracking-widest uppercase">最新里程碑</div>
              <div className="text-lg font-headline font-bold">GPT-5 架构预测模型已发布</div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 blur-[80px] rounded-full"></div>
        </motion.div>
      </section>

      {/* Bento Grid Resources */}
      <section className="bg-surface-container-low py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold font-headline tracking-tight mb-4">核心知识资产</h2>
              <p className="text-on-surface-variant max-w-md">为技术精英和战略愿景家精心策划的精准资源。</p>
            </div>
            <Link to="/catalog" className="text-primary font-bold flex items-center gap-2 group">
              浏览完整目录 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="md:col-span-2 group relative h-96 rounded-2xl overflow-hidden bg-surface-container p-10 flex flex-col justify-end border border-white/5 hover:border-primary/20 transition-all">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvoank1TDtDabxND34_hIENcK_R4P6X92tX5hDkjehP9CWt154kROvTgDcTgv3i10I7GYBw1Ul04ZDP4fxq9O82F-42vWxnQ7BTxgcVbKrpj_kLxdEPBL3qr2jpSs8Uibg-uXPNcsf3RNCAhFXZJKD6ggyyEFYBuE_MoCWuk87lUa2CW7zplyWo-GPobKdGsuRnG9rHRvOcBAOa_L1B0ozZmYRhqjghDzyBt1d86bWeYsQQhZ5moPVxhiAHtPT9gNMmMpfgWdMjTlG" 
                  alt="AI 工具目录" 
                  className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/80 to-transparent"></div>
              </div>
              <div className="relative z-10">
                <Database className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-3xl font-bold font-headline mb-3">AI 工具目录</h3>
                <p className="text-on-surface-variant max-w-sm mb-6">包含 2,500 多个经审核的生产级 AI 模型和开发工具数据库。</p>
                <button className="bg-surface-container-high px-5 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:text-on-primary transition-all">
                  访问数据库
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group h-96 rounded-2xl overflow-hidden bg-surface-container p-10 flex flex-col justify-end border border-white/5 hover:border-primary/20 transition-all">
              <div className="relative z-10">
                <BookOpen className="w-10 h-10 text-tertiary mb-4" />
                <h3 className="text-2xl font-bold font-headline mb-3">最新研究</h3>
                <p className="text-on-surface-variant mb-6 text-sm">精选 NeurIPS、ICML 和 OpenAI 实验室的突破性论文摘要。</p>
                <button className="text-primary font-bold text-sm flex items-center gap-2 group/btn">
                  阅读论文 <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group h-96 rounded-2xl overflow-hidden bg-surface-container p-10 flex flex-col justify-end border border-white/5 hover:border-primary/20 transition-all">
              <div className="relative z-10">
                <Network className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold font-headline mb-3">飞书文档中心</h3>
                <p className="text-on-surface-variant mb-6 text-sm">企业级工作流方案和内部文档模板库。</p>
                <Link to="/docs" className="text-primary font-bold text-sm flex items-center gap-2 group/btn">
                  探索中心 <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Card 4 */}
            <div className="md:col-span-2 group relative h-96 rounded-2xl overflow-hidden bg-surface-container p-10 flex flex-col justify-end border border-white/5 hover:border-primary/20 transition-all">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGuZ7o43SYuEOgVEtjjsvCHza-0Gi7p-LV6hGNcEC9IMCCQlUGnXLB-VdXohkuJ8QWCGuCr7IH87-6ILlUPwfehn0YbdvYA-WLIgpRhHtf5tAE4mFV28X3vbjRQlZQeak2oOAPFy5EUSglY50e7GtMib_Fx-4cKthjHvYp0Rtaz2jSgCItsVHphtDtR5EfcT8Ho_vOiWdcRCUTcU5x8tQH0syE4AYh8lK7M3wKzprZuQHUUsrUeNncVlluDdL3jicSk4c4AS8KlD8p" 
                  alt="Neural API" 
                  className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/80 to-transparent"></div>
              </div>
              <div className="relative z-10">
                <Key className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-3xl font-bold font-headline mb-3">Neural API 架构</h3>
                <p className="text-on-surface-variant max-w-sm mb-6">利用我们的低延迟矢量 API，在精心策划的数据集之上进行构建。</p>
                <button className="bg-primary text-on-primary px-6 py-3 rounded-xl text-sm font-bold transition-all">
                  获取 API 密钥
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-32 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 space-y-8">
            <div className="flex items-center gap-4 p-6 bg-surface-container rounded-2xl border-l-4 border-tertiary">
              <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center">
                <Network className="w-6 h-6 text-tertiary" />
              </div>
              <div>
                <div className="font-bold text-lg">14.2k 活跃专家</div>
                <div className="text-sm text-on-surface-variant">来自 DeepMind、Anthropic 和 Tesla 的顶尖研究员。</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-surface-container rounded-2xl border-l-4 border-primary">
              <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-bold text-lg">每周知识速递</div>
                <div className="text-sm text-on-surface-variant">获取公共渠道无法触达的独家深度见解。</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-surface-container rounded-2xl border-l-4 border-primary-container">
              <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center">
                <Key className="w-6 h-6 text-primary-container" />
              </div>
              <div>
                <div className="font-bold text-lg">精英认证</div>
                <div className="text-sm text-on-surface-variant">获得行业领军者认可的权威资质凭证。</div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl font-black font-headline tracking-tighter mb-6 leading-tight">加入精英<br/><span className="text-primary-container">AI 社群</span></h2>
            <p className="text-xl text-on-surface-variant mb-10 leading-relaxed">
              策展人的力量源自其贡献者。与正在塑造人工智能下一个十年的先驱者们建立连接。
            </p>
            <Link to="/community" className="inline-block w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-xl font-bold text-lg font-headline shadow-xl hover:shadow-primary/20 transition-all active:scale-95 text-center">
              进入精英阶层
            </Link>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="头像" 
                    className="w-10 h-10 rounded-full border-2 border-surface"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <span className="text-sm text-on-surface-variant font-medium">本周已有 500+ 新成员加入</span>
            </div>
          </div>
        </div>
      </section>

      {/* News Feed Section */}
      <section className="bg-surface-container-lowest py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <h2 className="text-4xl font-bold font-headline tracking-tight">情报流</h2>
            <div className="flex gap-4">
              <span className="px-4 py-2 rounded-full bg-secondary-container text-primary font-bold text-xs uppercase tracking-widest">全球动态</span>
              <span className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-bold text-xs uppercase tracking-widest">模型实验室</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                date: "2023年12月14日",
                title: "主权 AI 的兴起：为何国家级算力集群至关重要",
                desc: "随着各国竞相确保计算主权，我们分析了私人与公共 AI 基础设施之间不断变化的竞争格局。",
                author: "研究团队"
              },
              {
                date: "2023年12月12日",
                title: "扩散 Transformer：生成式视频的下一次跨越",
                desc: "深度探讨类 SORA 架构，以及为何 DiT 正在成为高保真合成视频的新标准。",
                author: "视觉 AI 部门"
              },
              {
                date: "2023年12月10日",
                title: "Llama-3 微调：面向金融领域的优化超参数",
                desc: "独家技术指南，介绍如何使 Meta 的最新模型适配高精度金融分析与报告需求。",
                author: "应用工程部"
              }
            ].map((article, i) => (
              <article key={i} className="p-8 rounded-2xl bg-surface-container border-b-2 border-transparent hover:border-primary transition-all group cursor-pointer">
                <time className="text-[10px] font-bold text-tertiary tracking-[0.2em] uppercase mb-4 block">{article.date}</time>
                <h4 className="text-xl font-bold font-headline mb-4 group-hover:text-primary transition-colors">{article.title}</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{article.desc}</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-[10px]">NC</div>
                  <span className="text-xs font-bold">{article.author}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
