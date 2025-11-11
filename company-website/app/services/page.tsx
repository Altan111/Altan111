import Link from 'next/link';

export default function Services() {
  const services = [
    {
      id: 'cloud',
      title: 'Cloud Solutions',
      tagline: 'Scalable, secure, and cost-effective cloud infrastructure',
      description: 'Transform your IT infrastructure with our comprehensive cloud solutions. We help businesses migrate, optimize, and manage their cloud environments across AWS, Azure, and Google Cloud platforms.',
      offerings: [
        'Cloud Strategy & Consulting',
        'Cloud Migration Services',
        'Infrastructure as Code (IaC)',
        'Cloud Security & Compliance',
        'Cost Optimization',
        'Multi-Cloud Management',
      ],
      benefits: [
        'Reduce infrastructure costs by up to 40%',
        'Improve scalability and flexibility',
        'Enhanced security and compliance',
        '99.99% uptime SLA',
      ],
    },
    {
      id: 'digital',
      title: 'Digital Transformation',
      tagline: 'Modernize your business for the digital age',
      description: 'Navigate the complexities of digital transformation with our end-to-end services. We help organizations reimagine their business processes, customer experiences, and operational models.',
      offerings: [
        'Digital Strategy Development',
        'Process Automation',
        'Legacy System Modernization',
        'API Development & Integration',
        'Microservices Architecture',
        'Change Management',
      ],
      benefits: [
        'Accelerate time-to-market',
        'Improve operational efficiency',
        'Enhanced customer experience',
        'Data-driven decision making',
      ],
    },
    {
      id: 'security',
      title: 'Cybersecurity',
      tagline: 'Protect your business from evolving threats',
      description: 'Comprehensive cybersecurity solutions to safeguard your digital assets. Our security experts provide proactive protection, threat detection, and incident response services.',
      offerings: [
        'Security Assessment & Audit',
        'Penetration Testing',
        'Security Operations Center (SOC)',
        'Incident Response',
        'Compliance Management',
        'Security Training',
      ],
      benefits: [
        '24/7 threat monitoring',
        'Compliance with industry standards',
        'Reduced security incidents',
        'Peace of mind for stakeholders',
      ],
    },
    {
      id: 'ai',
      title: 'AI & Analytics',
      tagline: 'Harness the power of data and artificial intelligence',
      description: 'Unlock insights and drive innovation with our AI and analytics solutions. We help organizations leverage machine learning, data science, and business intelligence to make smarter decisions.',
      offerings: [
        'Machine Learning Solutions',
        'Predictive Analytics',
        'Natural Language Processing',
        'Computer Vision',
        'Business Intelligence Dashboards',
        'Data Engineering',
      ],
      benefits: [
        'Improved decision-making accuracy',
        'Automated business processes',
        'Competitive advantage through insights',
        'ROI-focused implementations',
      ],
    },
    {
      id: 'devops',
      title: 'DevOps & Automation',
      tagline: 'Accelerate delivery with modern DevOps practices',
      description: 'Streamline your software delivery pipeline with our DevOps and automation services. We implement CI/CD, infrastructure automation, and monitoring solutions.',
      offerings: [
        'CI/CD Pipeline Setup',
        'Infrastructure Automation',
        'Container Orchestration',
        'Monitoring & Logging',
        'Release Management',
        'DevSecOps Implementation',
      ],
      benefits: [
        'Faster deployment cycles',
        'Reduced deployment failures',
        'Improved collaboration',
        'Enhanced system reliability',
      ],
    },
    {
      id: 'consulting',
      title: 'Technology Consulting',
      tagline: 'Strategic guidance for technology decisions',
      description: 'Expert technology consulting to help you make informed decisions. Our consultants provide strategic guidance on technology selection, architecture design, and implementation roadmaps.',
      offerings: [
        'Technology Strategy',
        'Architecture Design',
        'Vendor Selection',
        'Technology Roadmapping',
        'IT Governance',
        'Innovation Workshops',
      ],
      benefits: [
        'Aligned technology investments',
        'Reduced technology risks',
        'Faster innovation',
        'Expert guidance',
      ],
    },
  ];

  const caseStudies = [
    {
      client: 'Global Finance Corp',
      challenge: 'Legacy infrastructure limiting growth',
      solution: 'Cloud migration to AWS with microservices architecture',
      result: '60% cost reduction, 10x faster deployment',
    },
    {
      client: 'RetailTech Solutions',
      challenge: 'Manual processes causing delays',
      solution: 'Digital transformation with automation',
      result: '75% faster order processing, improved customer satisfaction',
    },
    {
      client: 'HealthCare Plus',
      challenge: 'Security compliance requirements',
      solution: 'Comprehensive cybersecurity implementation',
      result: 'HIPAA compliant, zero security incidents',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Comprehensive technology solutions designed to drive your business forward
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
                      {service.title}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      {service.tagline}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      {service.description}
                    </p>
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">What We Offer:</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {service.offerings.map((offering, idx) => (
                          <li key={idx} className="flex items-center text-gray-700">
                            <span className="text-primary-600 mr-2">✓</span>
                            {offering}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-lg">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Benefits:</h3>
                      <ul className="space-y-3">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="flex-shrink-0 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm mr-3">
                              ✓
                            </span>
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                {index < services.length - 1 && (
                  <div className="mt-20 border-b border-gray-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">Real results for real businesses</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{study.client}</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase">Challenge</p>
                    <p className="text-gray-700">{study.challenge}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase">Solution</p>
                    <p className="text-gray-700">{study.solution}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary-600 uppercase">Result</p>
                    <p className="text-gray-900 font-semibold">{study.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Let's discuss how our services can help transform your business
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
