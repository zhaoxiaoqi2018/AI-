import { motion } from 'motion/react';
import { FileText, Search, ExternalLink, Clock, Star, Folder, ChevronRight, Share2, MoreHorizontal } from 'lucide-react';

const docCategories = [
  { name: '新手指南', count: 12, icon: Star },
  { name: '技术文档', count: 45, icon: FileText },
  { name: '工作流模板', count: 28, icon: Folder },
  { name: '社区贡献', count: 156, icon: Share2 },
];

const recentDocs = [
  { title: "Neural Curator 提示词工程指南 v2.0", type: "文档", date: "2小时前", author: "Lila Reyes" },
  { title: "2024 AI 行业趋势深度报告", type: "PDF", date: "昨天", author: "研究团队" },
  { title: "Midjourney v6 参数对照表", type: "表格", date: "3天前", author: "Elena Voss" },
  { title: "Stable Diffusion WebUI 部署脚本", type: "代码", date: "1周前", author: "Chen Wei" },
];

export default function Docs() {
  return (
    <div className="pt-32 min-h-screen bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        {/* Header */}
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-tertiary font-bold text-xs uppercase tracking-widest mb-4">
              <div className="w-8 h-[1px] bg-tertiary"></div>
              飞书文档中心
            </div>
            <h1 className="text-5xl font-black font-headline tracking-tighter mb-6">知识库</h1>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              这里是 Neural Curator 的大脑。我们所有的研究、指南和内部工作流都托管在这里，供精英成员查阅。
            </p>
          </div>
          <div className="relative w-full md:max-w-xs group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="搜索文档..." 
              className="w-full bg-surface-container border border-white/5 py-3 pl-12 pr-4 rounded-xl text-sm focus:ring-1 focus:ring-primary/50 transition-all outline-none"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-8">
            <div className="bg-surface-container p-6 rounded-2xl border border-white/5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-outline mb-6">分类浏览</h3>
              <ul className="space-y-2">
                {docCategories.map((cat) => (
                  <li key={cat.name}>
                    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-container-high transition-all group">
                      <div className="flex items-center gap-3">
                        <cat.icon className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                        <span className="text-sm font-medium">{cat.name}</span>
                      </div>
                      <span className="text-[10px] font-bold text-outline bg-surface-container-lowest px-2 py-0.5 rounded-full">{cat.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-transparent p-8 rounded-2xl border border-primary/10 relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="font-bold font-headline mb-2">需要帮助？</h4>
                <p className="text-xs text-on-surface-variant mb-4">联系我们的文档团队获取定制化工作流支持。</p>
                <button className="text-primary text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  提交工单 <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                <FileText className="w-24 h-24" />
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-12">
            {/* Featured Section */}
            <section>
              <h2 className="text-xl font-bold font-headline mb-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-tertiary" />
                精选文档
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container p-8 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group cursor-pointer">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <FileText className="w-6 h-6" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-outline group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold font-headline mb-3">神经网络策展手册 2024</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                    关于如何在高噪声环境中识别、验证和存档高质量 AI 资产的权威指南。
                  </p>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-outline uppercase tracking-tighter">
                    <span>最后更新: 2024.03.15</span>
                    <span>•</span>
                    <span>阅读时间: 15 分钟</span>
                  </div>
                </div>
                <div className="bg-surface-container p-8 rounded-2xl border border-white/5 hover:border-tertiary/20 transition-all group cursor-pointer">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-tertiary/10 text-tertiary">
                      <Folder className="w-6 h-6" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-outline group-hover:text-tertiary transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold font-headline mb-3">企业级 AI 部署路线图</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                    从原型到生产：针对大型组织的安全 AI 集成策略和合规性检查清单。
                  </p>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-outline uppercase tracking-tighter">
                    <span>最后更新: 2024.03.10</span>
                    <span>•</span>
                    <span>阅读时间: 25 分钟</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Activity Table */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold font-headline flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  最近活动
                </h2>
                <button className="text-xs font-bold text-outline hover:text-primary transition-colors">查看全部</button>
              </div>
              <div className="bg-surface-container rounded-2xl overflow-hidden border border-white/5">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-high/50 border-b border-white/5">
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-outline">文档名称</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-outline">类型</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-outline">更新时间</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-outline">贡献者</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-outline"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {recentDocs.map((doc, i) => (
                      <tr key={i} className="hover:bg-surface-container-high/30 transition-colors group cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium group-hover:text-primary transition-colors">{doc.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-surface-container-lowest text-on-surface-variant">{doc.type}</span>
                        </td>
                        <td className="px-6 py-4 text-xs text-on-surface-variant">{doc.date}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-surface-container-highest"></div>
                            <span className="text-xs font-medium">{doc.author}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-1 text-outline hover:text-on-surface transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
