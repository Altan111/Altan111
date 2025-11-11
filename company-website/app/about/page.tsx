export default function About() {
  const team = [
    {
      name: 'David Martinez',
      role: 'CEO & Founder',
      bio: '20+ years in technology consulting with expertise in digital transformation',
    },
    {
      name: 'Sarah Thompson',
      role: 'Chief Technology Officer',
      bio: 'Former VP of Engineering at Fortune 500 company, cloud architecture expert',
    },
    {
      name: 'James Wilson',
      role: 'Head of Cybersecurity',
      bio: 'Certified security professional with 15+ years protecting enterprise systems',
    },
    {
      name: 'Lisa Chen',
      role: 'Director of AI & Analytics',
      bio: 'PhD in Machine Learning, leading data science initiatives',
    },
    {
      name: 'Robert Kumar',
      role: 'VP of Client Services',
      bio: 'Dedicated to ensuring exceptional client experiences and project success',
    },
    {
      name: 'Emily Davis',
      role: 'Head of Innovation',
      bio: 'Driving cutting-edge solutions and emerging technology adoption',
    },
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We constantly push boundaries to deliver cutting-edge solutions that drive business value.',
    },
    {
      title: 'Integrity',
      description: 'We build trust through transparency, honesty, and ethical business practices.',
    },
    {
      title: 'Excellence',
      description: 'We are committed to delivering the highest quality in everything we do.',
    },
    {
      title: 'Collaboration',
      description: 'We work closely with clients as partners to achieve shared success.',
    },
  ];

  const milestones = [
    { year: '2009', event: 'Company founded with a vision to transform businesses through technology' },
    { year: '2012', event: 'Reached 100 clients milestone and expanded to international markets' },
    { year: '2015', event: 'Achieved AWS Advanced Consulting Partner status' },
    { year: '2018', event: 'Launched AI & Analytics practice, serving Fortune 500 companies' },
    { year: '2021', event: 'Recognized as Best Technology Consulting Firm by Industry Awards' },
    { year: '2024', event: 'Celebrating 15 years of innovation with 500+ successful projects' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About TechConsult Pro</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Empowering businesses through innovative technology solutions since 2009
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              To empower organizations worldwide with innovative technology solutions that drive digital transformation, 
              enhance operational efficiency, and create sustainable competitive advantages in an ever-evolving digital landscape.
            </p>
            <div className="bg-primary-50 p-8 rounded-lg">
              <p className="text-lg text-gray-700 italic">
                "We believe that technology should be an enabler of growth, not a barrier. Our mission is to make 
                cutting-edge technology accessible and impactful for businesses of all sizes."
              </p>
              <p className="text-primary-600 font-semibold mt-4">- David Martinez, CEO & Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary-600">★</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">15 years of innovation and growth</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-24 text-right mr-8">
                    <span className="text-2xl font-bold text-primary-600">{milestone.year}</span>
                  </div>
                  <div className="flex-grow border-l-4 border-primary-600 pl-8 pb-8">
                    <p className="text-lg text-gray-700">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600">Meet the experts driving our success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl text-white font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Achievements */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">By The Numbers</h2>
            <p className="text-xl text-gray-600">Our impact in numbers</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-600 font-medium">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2">200+</div>
              <div className="text-gray-600 font-medium">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Industry Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Certifications & Partnerships</h2>
            <p className="text-xl text-gray-600">Recognized by industry leaders</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">☁️</div>
              <p className="font-semibold text-gray-900">AWS Advanced Partner</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🔷</div>
              <p className="font-semibold text-gray-900">Microsoft Gold Partner</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🔒</div>
              <p className="font-semibold text-gray-900">ISO 27001 Certified</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">✓</div>
              <p className="font-semibold text-gray-900">SOC 2 Compliant</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
