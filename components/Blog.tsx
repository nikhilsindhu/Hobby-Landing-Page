
import React from 'react';
import { FileText, Clock, ArrowRight } from 'lucide-react';

export const Blog: React.FC = () => {
  const posts = [
    {
      title: 'Simple Ways To Optimize Your Website For AI Search',
      category: 'Insight',
      date: 'Nov 2024',
      author: 'Kate Johnson',
      readTime: '5 min read',
    },
    {
      title: 'Always Keep Your Personal Objectives In Mind',
      category: 'Consulting',
      date: 'Dec 2024',
      author: 'Mark Weber',
      readTime: '8 min read',
    },
    {
      title: 'Focus on Your Personal Goals in AI Consulting',
      category: 'Strategy',
      date: 'Jan 2025',
      author: 'Mark Weber',
      readTime: '10 min read',
    },
  ];

  return (
    <section id="blog" className="py-32 bg-[#fcfcfd]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
          <div className="text-center md:text-left">
            <p className="text-[#0052CC] font-extrabold tracking-widest uppercase text-xs mb-4">Research & Insights</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#002147]">Recent News.</h2>
          </div>
          <button className="px-8 py-3 border-2 border-[#002147] text-[#002147] rounded font-bold hover:bg-[#002147] hover:text-white transition-all flex items-center gap-2">
            View News Library
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-8 rounded-xl shadow-sm hover:shadow-md transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
                <div className="w-12 h-12 rounded bg-blue-50 flex items-center justify-center group-hover:bg-[#0052CC] transition-colors">
                   <FileText className="w-6 h-6 text-[#0052CC] group-hover:text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#0052CC]">{post.category}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="text-xs font-bold text-slate-400">{post.date}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#002147] group-hover:text-[#0052CC] transition-colors">
                    {post.title}
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-8 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-[#002147]">{post.author}</p>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase font-bold justify-end">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-5 h-5 text-[#002147]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
