import { motion } from 'framer-motion';
import { Zap, Shield, BarChart3, Users, Database, Globe, Code, Settings, Brain, Clock, Lock, RefreshCw } from 'lucide-react';
import Card from '../components/Card';
import Section from '../components/Section';
import Badge from '../components/Badge';

const Features = () => {
  const coreFeatures = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI-Powered Automation',
      description: 'Leverage advanced machine learning to automate complex workflows and decision-making processes.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Intelligent Data Processing',
      description: 'Process and analyze millions of data points with our optimized AI engine and real-time pipelines.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Scalability',
      description: 'Deploy across multiple regions with automatic load balancing and edge computing capabilities.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Developer-Friendly API',
      description: 'RESTful and GraphQL APIs with comprehensive documentation and SDKs for all major languages.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const technicalFeatures = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Lightning Performance',
      description: 'Sub-millisecond response times with our globally distributed edge network.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description: 'SOC 2 Type II compliant with end-to-end encryption and role-based access control.',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Real-time Processing',
      description: 'Stream data processing with event-driven architecture and webhooks.',
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Data Privacy',
      description: 'GDPR and CCPA compliant with data residency options in multiple regions.',
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: 'Auto-scaling',
      description: 'Automatically scale resources based on demand with zero downtime.',
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: 'Custom Workflows',
      description: 'Build custom automation workflows with our visual drag-and-drop builder.',
    },
  ];

  const integrations = [
    { name: 'Slack', category: 'Communication' },
    { name: 'Salesforce', category: 'CRM' },
    { name: 'HubSpot', category: 'Marketing' },
    { name: 'Zapier', category: 'Automation' },
    { name: 'GitHub', category: 'Development' },
    { name: 'Jira', category: 'Project Management' },
    { name: 'Notion', category: 'Documentation' },
    { name: 'Figma', category: 'Design' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg">
      {/* Header */}
      <Section className="pt-32 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="primary" className="mb-6">
            ✨ Powerful Features
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Everything You Need to Succeed
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Comprehensive tools and features designed to help you automate, analyze, and optimize your business processes.
          </p>
        </div>
      </Section>

      {/* Core Features */}
      <Section className="bg-gray-50 dark:bg-dark-surface">
        <div className="grid md:grid-cols-2 gap-8">
          {coreFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Technical Features */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Built for Performance
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Enterprise-grade infrastructure designed for reliability, security, and speed.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicalFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Integrations */}
      <Section className="bg-gray-50 dark:bg-dark-surface">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Seamless Integrations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Connect with your favorite tools and services with our extensive integration library.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="p-6 text-center hover:border-primary-500 transition-colors">
                <div className="font-semibold text-gray-900 dark:text-white mb-2">
                  {integration.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {integration.category}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            And 100+ more integrations available
          </p>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-gradient-to-r from-primary-600 to-purple-600">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Start your free trial today and see the difference NeuraFlow AI can make.
          </p>
        </div>
      </Section>
    </div>
  );
};

export default Features;
