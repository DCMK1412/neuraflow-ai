import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github, Mail, MapPin, Calendar, Award, Users, Target } from 'lucide-react';
import Card from '../components/Card';
import Section from '../components/Section';
import Badge from '../components/Badge';

const About = () => {
  const team = [
    {
      name: 'Alex Thompson',
      role: 'CEO & Co-Founder',
      image: 'AT',
      bio: 'Former AI researcher at Google. Passionate about making AI accessible to everyone.',
      social: { linkedin: '#', twitter: '#' },
    },
    {
      name: 'Sarah Chen',
      role: 'CTO & Co-Founder',
      image: 'SC',
      bio: 'Ex-Principal Engineer at Meta. Expert in distributed systems and machine learning.',
      social: { linkedin: '#', twitter: '#', github: '#' },
    },
    {
      name: 'Michael Roberts',
      role: 'VP of Engineering',
      image: 'MR',
      bio: 'Led engineering teams at Stripe and Airbnb. Focused on developer experience.',
      social: { linkedin: '#', github: '#' },
    },
    {
      name: 'Emily Watson',
      role: 'Head of Product',
      image: 'EW',
      bio: 'Product leader with 10+ years experience building B2B SaaS products.',
      social: { linkedin: '#', twitter: '#' },
    },
  ];

  const timeline = [
    {
      year: '2021',
      title: 'Company Founded',
      description: 'NeuraFlow AI was founded with a vision to democratize AI automation.',
    },
    {
      year: '2022',
      title: 'Seed Funding',
      description: 'Raised $10M in seed funding from top-tier VCs to accelerate product development.',
    },
    {
      year: '2023',
      title: 'Product Launch',
      description: 'Launched our flagship platform with 100+ enterprise customers in the first month.',
    },
    {
      year: '2024',
      title: 'Series A',
      description: 'Closed $50M Series A to expand globally and grow our team.',
    },
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Mission-Driven',
      description: 'We\'re committed to making AI accessible and beneficial for businesses of all sizes.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Customer First',
      description: 'Our customers\' success is our success. We obsess over their experience.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from code to customer support.',
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg">
      {/* Header */}
      <Section className="pt-32 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="primary" className="mb-6">
            🏢 About Us
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Building the Future of AI
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            We're a team of passionate engineers and researchers dedicated to making AI automation accessible to every business.
          </p>
        </div>
      </Section>

      {/* Mission */}
      <Section className="bg-gray-50 dark:bg-dark-surface">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            To democratize artificial intelligence and empower businesses of all sizes to automate complex processes, 
            make data-driven decisions, and unlock new possibilities through intelligent automation.
          </p>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Values
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-gray-50 dark:bg-dark-surface">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Journey
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Key milestones in our growth story
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-6 mb-8"
            >
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {item.year}
                </div>
              </div>
              <div className="flex-1">
                <Card className="p-6 h-full">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Meet the Team
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            The people behind NeuraFlow AI
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {member.image}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 text-sm text-center mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-4">
                  {member.bio}
                </p>
                <div className="flex justify-center space-x-3">
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a href={member.social.twitter} className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.github && (
                    <a href={member.social.github} className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Contact CTA */}
      <Section className="bg-gradient-to-r from-primary-600 to-purple-600">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            We're always looking for talented people to help us build the future of AI.
          </p>
          <div className="flex items-center justify-center space-x-2 text-white">
            <Mail className="w-5 h-5" />
            <span className="text-lg">careers@neuraflow.ai</span>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default About;
