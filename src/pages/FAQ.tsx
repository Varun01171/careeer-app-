import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageCircle, Mail, Phone } from 'lucide-react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqCategories = [
    {
      title: 'Getting Started',
      faqs: [
        {
          question: 'What is Placemint and how does it work?',
          answer: 'Placemint is a comprehensive career platform designed specifically for freshers and early-career professionals. We provide curated job listings, learning resources, DSA practice problems, career roadmaps, and a supportive community to help you land your dream job in tech.'
        },
        {
          question: 'Is Placemint free to use?',
          answer: 'Yes! Placemint offers a free tier that includes access to job listings, basic learning resources, and community features. We also offer premium plans with additional features like advanced analytics, priority support, and exclusive content.'
        },
        {
          question: 'How do I create an account?',
          answer: 'You can sign up for free using your email address, Google account, or LinkedIn profile. Simply click the "Get Started" button and follow the registration process. It takes less than 2 minutes to set up your profile.'
        },
        {
          question: 'Do I need any specific qualifications to use Placemint?',
          answer: 'No specific qualifications are required! Placemint is designed for everyone from complete beginners to those with some experience. Whether you\'re a student, recent graduate, or looking to switch careers, our platform has resources for you.'
        }
      ]
    },
    {
      title: 'Job Search & Applications',
      faqs: [
        {
          question: 'How are jobs curated on Placemint?',
          answer: 'Our team manually reviews and curates every job listing to ensure they are legitimate, fresher-friendly, and from reputable companies. We focus on entry-level positions, internships, and roles that welcome candidates with 0-2 years of experience.'
        },
        {
          question: 'Can I apply to jobs directly through Placemint?',
          answer: 'Yes! You can apply to most jobs directly through our platform. We also provide application tracking tools to help you monitor your progress and follow up appropriately.'
        },
        {
          question: 'How do I track my job applications?',
          answer: 'Use our Job Tracker tool to monitor all your applications in one place. You can update application status, add notes, set reminders, and track your overall progress. Access it from the Tools menu in the header.'
        },
        {
          question: 'What should I include in my job application?',
          answer: 'A strong application typically includes a tailored resume, a compelling cover letter, and relevant project links. Use our Resume Reviewer tool to get AI-powered feedback and improve your chances of getting noticed.'
        }
      ]
    },
    {
      title: 'Learning & Skill Development',
      faqs: [
        {
          question: 'What learning resources does Placemint offer?',
          answer: 'We provide DSA practice problems, career roadmaps, coding challenges, interview preparation materials, and curated courses. Our learning paths are designed to take you from beginner to job-ready in your chosen field.'
        },
        {
          question: 'Are the DSA problems suitable for beginners?',
          answer: 'Absolutely! Our DSA problems are categorized by difficulty (Easy, Medium, Hard) and include detailed explanations. We recommend starting with Easy problems and gradually progressing to more challenging ones.'
        },
        {
          question: 'How do career roadmaps work?',
          answer: 'Our interactive roadmaps provide step-by-step guidance for different tech career paths like Full Stack Development, Data Science, DevOps, etc. Each roadmap includes recommended resources, projects, and milestones to track your progress.'
        },
        {
          question: 'Can I get certificates for completing courses?',
          answer: 'Yes! Premium users receive certificates of completion for courses and learning paths. These certificates can be added to your LinkedIn profile and resume to showcase your skills to potential employers.'
        }
      ]
    },
    {
      title: 'Community & Support',
      faqs: [
        {
          question: 'How can I connect with other job seekers?',
          answer: 'Join our active community through WhatsApp groups, LinkedIn community, Telegram channels, and Discord server. Share experiences, get advice, participate in mock interviews, and build your professional network.'
        },
        {
          question: 'Can I get mentorship through Placemint?',
          answer: 'Yes! Our community includes experienced professionals who provide mentorship and guidance. Premium users get access to 1-on-1 mentoring sessions with industry experts.'
        },
        {
          question: 'How do I report inappropriate content or behavior?',
          answer: 'We have zero tolerance for inappropriate behavior. Use the report feature on any post or message, or contact our support team directly. We review all reports within 24 hours and take appropriate action.'
        },
        {
          question: 'What kind of support do you provide?',
          answer: 'We offer email support for all users, with priority support for premium members. Our support team helps with technical issues, account problems, and general guidance on using the platform effectively.'
        }
      ]
    },
    {
      title: 'Tools & Features',
      faqs: [
        {
          question: 'How does the Resume Reviewer work?',
          answer: 'Our AI-powered Resume Reviewer analyzes your resume for content, formatting, ATS compatibility, and provides actionable feedback. Upload your resume and get instant suggestions to improve your chances of getting interviews.'
        },
        {
          question: 'What is the Tax Calculator for?',
          answer: 'Our Tax Calculator helps you understand your take-home salary after taxes and deductions. It\'s especially useful for freshers to compare job offers and plan their finances effectively.'
        },
        {
          question: 'Can I save jobs for later?',
          answer: 'Yes! Click the bookmark icon on any job listing to save it to your dashboard. You can access all your saved jobs from the "Saved Jobs" section in your dashboard.'
        },
        {
          question: 'How do job alerts work?',
          answer: 'Set up job alerts based on your preferences (location, role, experience level) and get notified when matching opportunities are posted. You can customize alert frequency in your account settings.'
        }
      ]
    },
    {
      title: 'Account & Privacy',
      faqs: [
        {
          question: 'How do I update my profile information?',
          answer: 'Go to your Dashboard and click on the Profile tab. You can update your personal information, skills, experience, and preferences. Keep your profile updated to get better job recommendations.'
        },
        {
          question: 'Is my personal information secure?',
          answer: 'Yes! We use industry-standard encryption and security measures to protect your data. We never share your personal information with third parties without your explicit consent. Read our Privacy Policy for more details.'
        },
        {
          question: 'Can I delete my account?',
          answer: 'Yes, you can delete your account at any time from the Account Settings page. This will permanently remove all your data from our servers. Note that this action cannot be undone.'
        },
        {
          question: 'How do I change my password?',
          answer: 'Go to Dashboard > Settings > Account Settings and click "Change Password". You can also reset your password from the login page if you\'ve forgotten it.'
        }
      ]
    }
  ];

  const toggleItem = (categoryIndex: number, faqIndex: number) => {
    const itemId = categoryIndex * 1000 + faqIndex;
    setOpenItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const isOpen = (categoryIndex: number, faqIndex: number) => {
    const itemId = categoryIndex * 1000 + faqIndex;
    return openItems.includes(itemId);
  };

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Questions</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about Placemint. Can't find what you're looking for? 
            Contact our support team.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative group max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 shadow-sm hover:shadow-md"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {category.faqs.map((faq, faqIndex) => (
                  <div key={faqIndex} className="p-6 hover:bg-gray-50 transition-colors duration-300">
                    <button
                      onClick={() => toggleItem(categoryIndex, faqIndex)}
                      className="w-full flex items-center justify-between text-left group"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 pr-4">
                        {faq.question}
                      </h3>
                      {isOpen(categoryIndex, faqIndex) ? (
                        <ChevronUp className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-all duration-300 transform group-hover:scale-110" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-all duration-300 transform group-hover:scale-110" />
                      )}
                    </button>
                    {isOpen(categoryIndex, faqIndex) && (
                      <div className="mt-4 animate-in slide-in-from-top-2 duration-300">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {searchTerm && filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any FAQs matching "{searchTerm}". Try different keywords or contact support.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Contact Support */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our support team is here to help! Get in touch and we'll respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@placemint.com"
              className="group inline-flex items-center px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              <Mail className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Email Support
            </a>
            <a
              href="/community"
              className="group inline-flex items-center px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              <MessageCircle className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Join Community
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;