import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import { fetchMarkdown } from '../services/githubService';
import { Loader2, BookOpen, MessageSquare } from 'lucide-react';
import { BLOG_CONFIG, FAQ_DATA } from '../constants';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { PageHeader, Clarification } from '../components/ui/Typography';
import { Toggle } from '../components/ui/Toggle';

const Blog: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('qa');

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

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Project Updates"
        subtitle="Latest news and frequently asked questions from the HSP team."
      />
      
      <Container className="max-w-4xl pb-24 relative z-10">
        <div className="flex justify-center mb-8">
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
            <div className="divide-y divide-white/5">
              {FAQ_DATA.map((faq, index) => (
                <div 
                  key={index} 
                  className="py-8 first:pt-0 last:pb-0 transition-colors duration-300 group"
                >
                  <div className="flex items-start gap-6">
                    <div className="text-space-accent font-mono text-lg opacity-30 select-none group-hover:opacity-60 transition-opacity">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-display text-white leading-tight tracking-tight">
                        {faq.question}
                      </h3>
                      <div className="text-gray-400 font-light leading-relaxed text-sm border-l border-white/10 pl-6">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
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
