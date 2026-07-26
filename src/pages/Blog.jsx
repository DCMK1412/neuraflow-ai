import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import Card from '../components/Card';
import Section from '../components/Section';
import Badge from '../components/Badge';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI Automation in Business',
      excerpt: 'Explore how artificial intelligence is revolutionizing business processes and what the future holds for automation.',
      author: 'Alex Thompson',
      date: 'Dec 15, 2024',
      readTime: '8 min read',
      category: 'AI Trends',
      image: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Building Scalable Machine Learning Pipelines',
      excerpt: 'Learn best practices for creating ML pipelines that can handle millions of data points efficiently.',
      author: 'Sarah Chen',
      date: 'Dec 10, 2024',
      readTime: '12 min read',
      category: 'Engineering',
      image: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Security Best Practices for AI Applications',
      excerpt: 'Essential security measures every organization should implement when deploying AI solutions.',
      author: 'Michael Roberts',
      date: 'Dec 5, 2024',
      readTime: '6 min read',
      category: 'Security',
      image: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      title: 'Real-time Analytics: A Complete Guide',
      excerpt: 'Everything you need to know about implementing real-time analytics in your applications.',
      author: 'Emily Watson',
      date: 'Nov 28, 2024',
      readTime: '10 min read',
      category: 'Analytics',
      image: 'from-orange-500 to-red-500',
    },
    {
      id: 5,
      title: 'Integrating AI with Legacy Systems',
      excerpt: 'Strategies for successfully incorporating AI capabilities into existing infrastructure.',
      author: 'Alex Thompson',
      date: 'Nov 20, 2024',
      readTime: '9 min read',
      category: 'Integration',
      image: 'from-indigo-500 to-blue-500',
    },
    {
      id: 6,
      title: 'The ROI of AI Automation',
      excerpt: 'Measuring and maximizing the return on investment for your AI automation initiatives.',
      author: 'Sarah Chen',
      date: 'Nov 15, 2024',
      readTime: '7 min read',
      category: 'Business',
      image: 'from-teal-500 to-green-500',
    },
  ];

  const categories = ['All', 'AI Trends', 'Engineering', 'Security', 'Analytics', 'Integration', 'Business'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg">
      {/* Header */}
      <Section className="pt-32 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="primary" className="mb-6">
            📝 Blog
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Insights & Resources
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Stay updated with the latest trends, best practices, and insights in AI automation.
          </p>
        </div>
      </Section>

      {/* Category Filter */}
      <Section className="pb-8">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </Section>

      {/* Blog Posts */}
      <Section className="pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden">
                <div className={`h-48 bg-gradient-to-br ${post.image} flex items-center justify-center`}>
                  <span className="text-white text-6xl font-bold opacity-20">{post.id}</span>
                </div>
                <div className="p-6">
                  <Badge variant="primary" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-primary-600 dark:text-primary-400 font-medium flex items-center hover:underline">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Newsletter */}
      <Section className="bg-gray-50 dark:bg-dark-surface">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Get the latest insights delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-bg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Blog;
