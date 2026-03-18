import { Share2, Globe, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full pt-24 pb-12 bg-surface-container-low border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <div className="text-xl font-headline font-black text-on-surface mb-6">Neural Curator</div>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
            全球领先的 AI 情报数字化档案馆。由专家策展，由社群驱动。
          </p>
          <div className="flex gap-4">
            <button className="p-2 rounded-lg bg-surface-container hover:text-primary transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg bg-surface-container hover:text-primary transition-colors">
              <Globe className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg bg-surface-container hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div>
          <h5 className="text-on-surface font-bold text-sm uppercase tracking-widest mb-6">平台</h5>
          <ul className="space-y-4 text-sm">
            <li><Link to="/catalog" className="text-on-surface-variant hover:text-primary transition-colors">资源目录</Link></li>
            <li><Link to="/community" className="text-on-surface-variant hover:text-primary transition-colors">社群</Link></li>
            <li><Link to="#" className="text-on-surface-variant hover:text-primary transition-colors">Discord</Link></li>
            <li><Link to="/docs" className="text-on-surface-variant hover:text-primary transition-colors">飞书文档中心</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-on-surface font-bold text-sm uppercase tracking-widest mb-6">知识</h5>
          <ul className="space-y-4 text-sm">
            <li><Link to="#" className="text-on-surface-variant hover:text-primary transition-colors">研究论文</Link></li>
            <li><Link to="/catalog" className="text-on-surface-variant hover:text-primary transition-colors">工具目录</Link></li>
            <li><Link to="#" className="text-on-surface-variant hover:text-primary transition-colors">Neural API</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-on-surface font-bold text-sm uppercase tracking-widest mb-6">法律</h5>
          <ul className="space-y-4 text-sm">
            <li><Link to="#" className="text-on-surface-variant hover:text-primary transition-colors">隐私架构</Link></li>
            <li><Link to="#" className="text-on-surface-variant hover:text-primary transition-colors">访问条款</Link></li>
            <li><Link to="#" className="text-on-surface-variant hover:text-primary transition-colors">联系精英支持</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-on-surface-variant opacity-80">
          © 2024 Neural Curator. 未来数字化档案馆。
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-bold text-tertiary uppercase tracking-tighter">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            系统运行正常
          </div>
          <div className="text-xs text-on-surface-variant">版本 4.0.2-NeuralSlate</div>
        </div>
      </div>
    </footer>
  );
}
