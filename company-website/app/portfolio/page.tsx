'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Global Finance Corp - Cloud Migration',
      category: 'cloud',
      client: 'Global Finance Corp',
      industry: 'Financial Services',
      description: 'Complete migration of legacy infrastructure to AWS cloud with microservices architecture.',
      challenge: 'Legacy monolithic application limiting scalability and increasing operational costs.',
      solution: 'Designed and implemented a cloud-native architecture using AWS services, containerization with Docker, and orchestration with Kubernetes.',
      results: [
        '60% reduction in infrastructure costs',
        '10x faster deployment cycles',
        '99.99% uptime achieved',
        'Improved scalability for peak loads',
      ],
      technologies: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
      duration: '6 months',
    },
    {
      id: 2,
      title: 'RetailTech Solutions - Digital Transformation',
      category: 'digital',
      client: 'RetailTech Solutions',
      industry: 'Retail & E-commerce',
      description: 'End-to-end digital transformation including process automation and customer experience enhancement.',
      challenge: 'Manual processes causing delays and poor customer experience.',
      solution: 'Implemented automated workflows, integrated systems, and developed a modern customer portal.',
      results: [
        '75% faster order processing',
        '40% increase in customer satisfaction',
        '50% reduction in manual errors',
        'Real-time inventory management',
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'RPA', 'API Gateway'],
      duration: '8 months',
    },
    {
      id: 3,
      title: 'HealthCare Plus - Cybersecurity Implementation',
      category: 'security',
      client: 'HealthCare Plus',
      industry: 'Healthcare',
      description: 'Comprehensive cybersecurity solution ensuring HIPAA compliance and data protection.',
      challenge: 'Meeting strict healthcare compliance requirements while maintaining system accessibility.',
      solution: 'Implemented multi-layered security architecture with 24/7 monitoring and incident response.',
      results: [
        'HIPAA compliance achieved',
        'Zero security incidents',
        '24/7 threat monitoring',
        'Successful security audits',
      ],
      technologies: ['SIEM', 'Firewall', 'Encryption', 'IAM', 'SOC'],
      duration: '4 months',
    },
    {
      id: 4,
      title: 'Manufacturing Co - AI-Powered Analytics',
      category: 'ai',
      client: 'Manufacturing Co',
      industry: 'Manufacturing',
      description: 'Machine learning solution for predictive maintenance and quality control.',
      challenge: 'Unexpected equipment failures causing production downtime and quality issues.',
      solution: 'Developed ML models for predictive maintenance and real-time quality monitoring.',
      results: [
        '45% reduction in downtime',
        '30% improvement in quality',
        '$2M annual cost savings',
        'Proactive maintenance scheduling',
      ],
      technologies: ['Python', 'TensorFlow', 'Azure ML', 'Power BI', 'IoT'],
      duration: '5 months',
    },
    {
      id: 5,
      title: 'TechStartup Inc - DevOps Transformation',
      category: 'devops',
      client: 'TechStartup Inc',
      industry: 'Technology',
      description: 'Complete DevOps implementation with CI/CD pipelines and infrastructure automation.',
      challenge: 'Slow release cycles and frequent deployment failures.',
      solution: 'Established automated CI/CD pipelines, infrastructure as code, and monitoring systems.',
      results: [
        'Daily deployments vs monthly',
        '90% reduction in deployment failures',
        'Automated testing coverage 85%',
        'Improved team collaboration',
      ],
      technologies: ['Jenkins', 'GitLab', 'Ansible', 'Prometheus', 'Grafana'],
      duration: '3 months',
    },
    {
      id: 6,
      title: 'Energy Corp - Enterprise Architecture',
      category: 'consulting',
      client: 'Energy Corp',
      industry: 'Energy & Utilities',
      description: 'Strategic technology roadmap and enterprise architecture design.',
      challenge: 'Fragmented systems and lack of technology strategy.',
      solution: 'Developed comprehensive technology strategy and modernization roadmap.',
      results: [
        'Unified technology vision',
        '5-year strategic roadmap',
        'Reduced technology debt',
        'Improved system integration',
      ],
      technologies: ['Enterprise Architecture', 'Strategy', 'Integration', 'Governance'],
      duration: '4 months',
    },
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'cloud', name: 'Cloud Solutions' },
    { id: 'digital', name: 'Digital Transformation' },
    { id: 'security', name: 'Cybersecurity' },
    { id: 'ai', name: 'AI & Analytics' },
    { id: 'devops', name: 'DevOps' },
    { id: 'consulting', name: 'Consulting' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Explore our successful projects and client success stories
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeFilter === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                <div className="p-8">
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                      {project.industry}
                    </span>
                    <span className="text-gray-500 text-sm">Duration: {project.duration}</span>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{project.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Challenge</h3>
                      <p className="text-gray-700">{project.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Solution</h3>
                      <p className="text-gray-700">{project.solution}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Results</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {project.results.map((result, idx) => (
                        <div key={idx} className="flex items-start">
                          <span className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm mr-3">
                            ✓
                          </span>
                          <span className="text-gray-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted By Industry Leaders</h2>
            <p className="text-xl text-gray-600">We've partnered with amazing companies</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Global Finance Corp', 'RetailTech Solutions', 'HealthCare Plus', 'Manufacturing Co', 'TechStartup Inc', 'Energy Corp', 'LogisticsPro', 'EduTech Global'].map((client, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md flex items-center justify-center">
                <span className="text-gray-700 font-semibold text-center">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Success Story?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve similar results
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
