import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import { fetchMarkdown } from '../services/githubService';
import { Loader2, BookOpen, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { BLOG_CONFIG, FAQ_DATA } from '../constants';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { PageHeader, Clarification } from '../components/ui/Typography';
import { Toggle } from '../components/ui/Toggle';
import { motion, AnimatePresence } from 'framer-motion';

const Blog: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('qa');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      if (activeTab === 'blog') {
        setLoading(true);
        try {
          const data = await fetchMarkdown(BLOG_CONFIG.blogUrl);
          setContent(data);
        } catch (error) {
          console.error("Failed to fetch blog:", error);
          setContent("Failed to load blog content.");
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    loadContent();
  }, [activeTab]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      <div className="relative">
        <PageHeader 
          title="Project Updates"
          subtitle="Latest news and frequently asked questions from the HSP team."
        />
        
        <Container className="absolute inset-0 pointer-events-none flex items-center justify-end pt-20">
          <div className="pointer-events-auto">
            <Toggle 
              className="w-full md:w-64"
              value={activeTab}
              onChange={setActiveTab}
              options={[
                { label: 'FAQ', value: 'qa', icon: <MessageSquare /> },
                { label: 'Dev Blog', value: 'blog', icon: <BookOpen /> }
              ]}
            />
          </div>
        </Container>
      </div>

      <Container className="max-w-4xl pb-24 pt-12 relative z-10">
        <Card className="min-h-[500px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-space-accent/20 to-transparent"></div>
          
          {activeTab === 'blog' ? (
            loading ? (
              <div className="flex flex-col items-center justify-center h-[300px] text-gray-600 gap-6">
                <Loader2 className="w-10 h-10 animate-spin text-space-accent" />
                <Clarification>Fetching from GitHub...</Clarification>
              </div>
            ) : (
              <div className="prose prose-invert prose-space max-w-none prose-headings:tracking-tight prose-a:no-underline hover:prose-a:underline font-light leading-relaxed text-lg">
                <Markdown>{content}</Markdown>
              </div>
            )
          ) : (
            <div className="space-y-4">
              {FAQ_DATA.map((faq, index) => (
                <div 
                  key={index} 
                  className="border border-white/5 rounded-xl bg-space-800/30 overflow-hidden transition-colors hover:bg-space-800/50"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-3 text-left focus:outline-none"
                  >
                    <span className="text-sm text-white pr-8">{faq.question}</span>
                    {openFaqIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-space-accent shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                    )}
                  </button>
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-3 pb-3 text-sm text-gray-400 font-light leading-relaxed border-t border-white/5 pt-2">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          )}
        </Card>
      </Container>
    </div>
  );
};

export default Blog;
