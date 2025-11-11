'use client';

import { useState } from 'react';

export default function Careers() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const jobListings = [
    {
      id: 1,
      title: 'Senior Cloud Architect',
      department: 'engineering',
      location: 'San Francisco, CA / Remote',
      type: 'Full-time',
      experience: '7+ years',
      description: 'Lead cloud architecture design and implementation for enterprise clients.',
      requirements: [
        'Extensive experience with AWS, Azure, or GCP',
        'Strong knowledge of microservices and containerization',
        'Experience with infrastructure as code (Terraform, CloudFormation)',
        'Excellent communication and leadership skills',
      ],
    },
    {
      id: 2,
      title: 'Cybersecurity Consultant',
      department: 'security',
      location: 'New York, NY / Hybrid',
      type: 'Full-time',
      experience: '5+ years',
      description: 'Provide cybersecurity consulting services to clients across various industries.',
      requirements: [
        'CISSP, CISM, or equivalent certification',
        'Experience with security assessments and penetration testing',
        'Knowledge of compliance frameworks (ISO 27001, SOC 2, HIPAA)',
        'Strong analytical and problem-solving skills',
      ],
    },
    {
      id: 3,
      title: 'AI/ML Engineer',
      department: 'engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '4+ years',
      description: 'Develop and deploy machine learning solutions for client projects.',
      requirements: [
        'Strong programming skills in Python',
        'Experience with ML frameworks (TensorFlow, PyTorch)',
        'Knowledge of MLOps and model deployment',
        'MS or PhD in Computer Science or related field preferred',
      ],
    },
    {
      id: 4,
      title: 'Digital Transformation Consultant',
      department: 'consulting',
      location: 'London, UK / Hybrid',
      type: 'Full-time',
      experience: '6+ years',
      description: 'Guide clients through digital transformation initiatives.',
      requirements: [
        'Experience in management consulting or similar role',
        'Strong understanding of business processes and technology',
        'Excellent presentation and stakeholder management skills',
        'MBA or equivalent preferred',
      ],
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      department: 'engineering',
      location: 'San Francisco, CA / Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Build and maintain CI/CD pipelines and infrastructure automation.',
      requirements: [
        'Experience with CI/CD tools (Jenkins, GitLab CI, GitHub Actions)',
        'Strong knowledge of containerization and orchestration',
        'Proficiency in scripting languages (Python, Bash)',
        'Experience with monitoring and logging tools',
      ],
    },
    {
      id: 6,
      title: 'Business Development Manager',
      department: 'sales',
      location: 'New York, NY',
      type: 'Full-time',
      experience: '5+ years',
      description: 'Drive new business opportunities and build client relationships.',
      requirements: [
        'Proven track record in B2B technology sales',
        'Strong network in enterprise technology space',
        'Excellent negotiation and closing skills',
        'Experience with CRM systems',
      ],
    },
    {
      id: 7,
      title: 'UX/UI Designer',
      department: 'design',
      location: 'Remote',
      type: 'Full-time',
      experience: '4+ years',
      description: 'Design intuitive user experiences for enterprise applications.',
      requirements: [
        'Strong portfolio demonstrating UX/UI design skills',
        'Proficiency in design tools (Figma, Sketch, Adobe XD)',
        'Understanding of user research and usability testing',
        'Experience with design systems',
      ],
    },
    {
      id: 8,
      title: 'Technical Writer',
      department: 'marketing',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Create technical documentation, whitepapers, and case studies.',
      requirements: [
        'Excellent writing and editing skills',
        'Ability to understand and explain complex technical concepts',
        'Experience with documentation tools',
        'Background in technology or engineering preferred',
      ],
    },
  ];

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'consulting', name: 'Consulting' },
    { id: 'security', name: 'Security' },
    { id: 'sales', name: 'Sales' },
    { id: 'design', name: 'Design' },
    { id: 'marketing', name: 'Marketing' },
  ];

  const benefits = [
    {
      title: 'Competitive Compensation',
      description: 'Industry-leading salaries and performance bonuses',
    },
    {
      title: 'Health & Wellness',
      description: 'Comprehensive health, dental, and vision insurance',
    },
    {
      title: 'Flexible Work',
      description: 'Remote work options and flexible schedules',
    },
    {
      title: 'Professional Development',
      description: 'Training budget and certification support',
    },
    {
      title: 'Paid Time Off',
      description: 'Generous PTO, holidays, and parental leave',
    },
    {
      title: 'Retirement Plans',
      description: '401(k) matching and financial planning',
    },
  ];

  const filteredJobs = selectedDepartment === 'all'
    ? jobListings
    : jobListings.filter(job => job.department === selectedDepartment);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
              Build your career with a leading technology consulting firm
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#openings"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors"
              >
                View Open Positions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why TechConsult Pro?</h2>
            <p className="text-xl text-gray-600">We invest in our people and their growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-primary-600">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation Culture</h3>
              <p className="text-gray-600">
                Work on cutting-edge projects with the latest technologies
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-primary-600">📈</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Career Growth</h3>
              <p className="text-gray-600">
                Clear career paths and continuous learning opportunities
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-primary-600">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Collaborative Team</h3>
              <p className="text-gray-600">
                Work with talented professionals in a supportive environment
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-primary-600">🌍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Global Impact</h3>
              <p className="text-gray-600">
                Make a difference for clients around the world
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-primary-600">⚖️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Work-Life Balance</h3>
              <p className="text-gray-600">
                Flexible schedules and remote work options
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-primary-600">💡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Projects</h3>
              <p className="text-gray-600">
                Variety of industries and challenging problems to solve
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Benefits & Perks</h2>
            <p className="text-xl text-gray-600">Comprehensive benefits package for our team</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section id="openings" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your next opportunity</p>
          </div>

          {/* Department Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDepartment(dept.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedDepartment === dept.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {dept.name}
              </button>
            ))}
          </div>

          {/* Job Cards */}
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <span className="flex items-center">
                        📍 {job.location}
                      </span>
                      <span className="flex items-center">
                        💼 {job.type}
                      </span>
                      <span className="flex items-center">
                        ⏱️ {job.experience}
                      </span>
                    </div>
                  </div>
                  <button className="mt-4 md:mt-0 px-6 py-3 bg-primary-600 text-white font-medium rounded-md hover:bg-primary-700 transition-colors">
                    Apply Now
                  </button>
                </div>

                <p className="text-gray-700 mb-4">{job.description}</p>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                  <ul className="space-y-1">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No positions available in this department.</p>
            </div>
          )}
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Culture</h2>
            <p className="text-xl text-gray-600">What it's like to work at TechConsult Pro</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Diversity & Inclusion</h3>
              <p className="text-gray-700 mb-4">
                We believe diverse teams build better solutions. We're committed to creating an 
                inclusive environment where everyone can thrive.
              </p>
              <p className="text-gray-700">
                Our diversity initiatives include mentorship programs, employee resource groups, 
                and unconscious bias training.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Learning & Development</h3>
              <p className="text-gray-700 mb-4">
                Continuous learning is part of our DNA. We provide resources and support for 
                professional growth and skill development.
              </p>
              <p className="text-gray-700">
                Annual training budget, conference attendance, certification programs, and 
                internal knowledge sharing sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Don't See the Right Role?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors">
            Submit Your Resume
          </button>
        </div>
      </section>
    </div>
  );
}
