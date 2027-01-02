import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  ChevronRight,
  Shield,
  Eye,
  Share2,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { BLOG_ARTICLES_MAP } from '../data/blogArticlesData';
import { useModal } from '../context/ModalContext';
import SEO from '../components/common/SEO';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const { openInspectionModal } = useModal();
  const staticBlog = BLOG_ARTICLES_MAP[slug] || null;
  const [blog, setBlog] = useState(staticBlog);
  const [loading, setLoading] = useState(!staticBlog && HAS_REMOTE_API);

  useEffect(() => {
    const localMatch = BLOG_ARTICLES_MAP[slug] || null;
    if (localMatch) {
      setBlog(localMatch);
      setLoading(false);
    }
    if (!HAS_REMOTE_API) {
      if (!localMatch) setLoading(false);
      return;
    }
    const fetchBlog = async () => {
      if (!localMatch) setLoading(true);
      try {
        const res = await API.get(`/blogs/${slug}`);
        if (res.data?.success && res.data.blog) {
          setBlog(res.data.blog);
        }
      } catch (err) {
        console.error('Error fetching blog post:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-safety-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-600 text-sm">Loading technical article...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <h2 className="text-2xl font-bold text-navy-950 mb-2">Article Not Found</h2>
        <Link
          to="/blog"
          className="bg-navy-900 text-white font-bold text-xs uppercase px-6 py-3 rounded-lg"
        >
          Back to Knowledgebase
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={blog.seoTitle || `${blog.title} | Robotic Duct Cleaning`}
        description={blog.seoDescription || blog.summary}
        canonical={`https://www.roboticductcleaning.com/blog/${blog.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: blog.title,
          image: blog.coverImage?.startsWith('http')
            ? blog.coverImage
            : `https://www.roboticductcleaning.com${blog.coverImage}`,
          author: {
            '@type': 'Organization',
            name: blog.author?.name || 'Shukla Enterprises Engineering Desk',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Robotic Duct Cleaning (Shukla Enterprises)',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.roboticductcleaning.com/favicon.svg',
            },
          },
          datePublished: blog.createdAt,
          dateModified: blog.createdAt,
          mainEntityOfPage: `https://www.roboticductcleaning.com/blog/${blog.slug}`,
          description: blog.seoDescription || blog.summary,
        }}
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/blog" className="hover:text-white">Knowledgebase</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-safety-400 truncate">{blog.category}</span>
          </div>

          <div className="space-y-4">
            <span className="bg-safety-500/20 text-safety-400 border border-safety-500/30 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {blog.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight text-white leading-tight">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300 pt-2 border-t border-navy-850">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-safety-400" />
                <span>{blog.author?.name} ({blog.author?.role})</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-safety-400" />
                <span>{blog.readTime || '5 min read'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-safety-400" />
                <span>
                  {new Date(blog.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white text-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-xl mb-10">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-80 sm:h-96 object-cover"
            />
          </div>

          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4">
            <div
              className="blog-rendered-content text-sm sm:text-base leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
                Tags:
              </span>
              {blog.tags.map((tag, i) => (
                <span
                  key={i}
                  className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Bottom Author Box & CTA */}
          <div className="mt-12 p-8 rounded-2xl bg-navy-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1">
              <div className="text-xs font-bold text-safety-400 uppercase tracking-widest">
                Need Engineering Assistance?
              </div>
              <h3 className="text-xl font-heading font-bold text-white">
                Book a Diagnostic Inspection For Your Facility
              </h3>
              <p className="text-slate-300 text-xs">
                Ensure regulatory compliance and zero fire hazard with certified robotic video proof.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/downloads/company-profile.pdf"
                download="Shukla-Enterprises-Company-Profile.pdf"
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl transition"
              >
                Company Profile (PDF)
              </a>
              <button
                onClick={() => openInspectionModal()}
                className="bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg transition cursor-pointer"
              >
                Request Free Audit
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetailPage;
