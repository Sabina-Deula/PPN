// components/Homepage.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../utils/iconMapper';
import { services, iotSolutions, stats, technologies, testimonials, clientLogos } from '../data/appdata'; 
import { heroData, aboutData, portfolioData, teamData } from '../data/maindata'; 
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import BG_VIDEO from '../assets/bg.mp4';

const Homepage = () => {
  const [email, setEmail] = useState('');
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7;
    }
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing to our newsletter!');
  };

  // Web image URLs...
  const aboutImage = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop";
  const teamImage1 = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop";
  const teamImage2 = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop";
  const teamImage3 = "https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=1974&auto=format&fit=crop";
  const teamImage4 = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop";
  const project1Image = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1974&auto=format&fit=crop";
  const project2Image = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop";
  const project3Image = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop";

  const teamImages = [teamImage1, teamImage2, teamImage3, teamImage4];
  const projectImages = [project1Image, project2Image, project3Image];

  return (
    <>
      {/* Video Background - COVERS ONLY HOMEPAGE */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute w-full h-full object-cover"
          onLoadedData={() => setIsVideoLoaded(true)}
          poster="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1974&auto=format&fit=crop"
        >
          <source src={BG_VIDEO} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Darker Overlay */}
        <div className="absolute inset-0 bg-black/75"></div>
        
        {!isVideoLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white">Loading...</div>
          </div>
        )}
      </div>
      
     
      <div className="relative z-10">
        {/* Hero Section */}
       <section className="relative text-white overflow-hidden min-h-[90vh] flex items-center">
  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-gray-900/30 to-emerald-900/20 " />
    <div 
  className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"
/>
 
  <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
  <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-lime-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
  
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full relative z-10">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
       
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          {heroData.title}
        </h1>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl">
          {heroData.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg">
            Start Your Project <Icon name="arrowRight" className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl backdrop-blur-sm">
            <Icon name="play" className="mr-2 h-5 w-5" />
            Watch Demo
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-6">
          {heroData.features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-lg">
              <Icon name={feature.icon} className="h-5 w-5 text-blue-300" />
              <span className="text-blue-100">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl">
        <h3 className="text-2xl font-bold mb-6">Get Free Consultation</h3>
        <form className="space-y-4">
          <Input 
            placeholder="Your Name" 
            className="bg-white/10 border-white/30 text-white placeholder:text-white/60 backdrop-blur-sm"
          />
          <Input 
            placeholder="Email Address" 
            type="email"
            className="bg-white/10 border-white/30 text-white placeholder:text-white/60 backdrop-blur-sm"
          />
          <Input 
            placeholder="Phone Number" 
            className="bg-white/10 border-white/30 text-white placeholder:text-white/60 backdrop-blur-sm"
          />
          <textarea 
            placeholder="Project Details"
            className="w-full bg-white/10 border border-white/30 rounded-lg p-3 text-white placeholder:text-white/60 min-h-[120px] backdrop-blur-sm"
          />
          <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 py-3 text-lg backdrop-blur-sm">
            Request Consultation
          </Button>
        </form>
      </div>
    </div>
  </div>
</section>

        {/* Stats Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {stats.map((stat) => {
                const StatIcon = Icon;
                return (
                  <div key={stat.id} className="text-center bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all">
                    <div className="text-3xl font-bold text-lime-300 mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-200">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services Section */}
       <section id="services" className="py-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our IT Services</h2>
      <p className="text-lg text-gray-200 max-w-3xl mx-auto">
        Comprehensive technology solutions tailored to your business needs
      </p>
    </div>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service) => (
        <div 
          key={service.id} 
          className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:border-blue-300 hover:bg-white/20 transition-all duration-300 text-center"
        >
          {/* Icon and Title Container - Centered */}
          <div className="flex flex-col items-center justify-center mb-6">
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <Icon name={service.icon} className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">{service.title}</h3>
          </div>
          
          {/* Description and Features - Left-aligned for readability */}
          <div className="text-left">
            <p className="text-gray-200 mb-4">{service.description}</p>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-300">
                  <Icon name="checkCircle" className="h-4 w-4 text-lime-300 mr-2 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <Button variant="ghost" className="mt-6 text-white hover:text-blue-300 hover:bg-white/10 p-0">
            Learn More <Icon name="arrowRight" className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* IoT Solutions Section */}
    <section id="iot" className="py-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">IoT Solutions</h2>
      <p className="text-lg text-gray-200 max-w-3xl mx-auto">
        Smart connected solutions for modern businesses and homes
      </p>
    </div>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {iotSolutions.map((solution) => (
        <div key={solution.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-blue-300 hover:bg-white/20 transition-all text-center">
          {/* Centered Icon and Title Container */}
          <div className="flex flex-col items-center justify-center mb-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/30 flex items-center justify-center mb-3">
              <Icon name={solution.icon} className="h-6 w-6 text-blue-300" />
            </div>
            <h3 className="text-lg font-bold text-white">{solution.title}</h3>
          </div>
          
          {/* Description - Centered */}
          <p className="text-gray-200 text-sm mb-4">{solution.description}</p>
          
          {/* Applications - Centered */}
          <div className="flex flex-wrap gap-2 justify-center">
            {solution.applications?.map((app, idx) => (
              <span key={idx} className="px-3 py-1 bg-blue-500/20 text-blue-200 text-xs rounded-full border border-blue-400/30">
                {app}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* About Section */}
        <section id="about" className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{aboutData.title}</h2>
                <p className="text-lg text-gray-200 mb-6">{aboutData.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {aboutData.points.map((point, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Icon name="checkCircle" className="h-5 w-5 text-lime-300 flex-shrink-0" />
                      <span className="text-gray-200">{point}</span>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-white mb-2 flex items-center">
                      <Icon name="target" className="h-5 w-5 text-blue-300 mr-2" />
                      Our Mission
                    </h4>
                    <p className="text-gray-200">{aboutData.mission}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 flex items-center">
                      <Icon name="globe" className="h-5 w-5 text-blue-300 mr-2" />
                      Our Vision
                    </h4>
                    <p className="text-gray-200">{aboutData.vision}</p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src={aboutImage} 
                  alt="About Pariwartan Prabidhi" 
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover border-4 border-white/20"
                />
                <div className="absolute -bottom-6 -right-6 bg-blue-500 text-white p-6 rounded-2xl shadow-xl border border-white/20">
                  <div className="text-3xl font-bold">5+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio/Projects Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Recent Projects</h2>
              <p className="text-lg text-gray-200 max-w-3xl mx-auto">
                See how we've helped businesses transform with technology
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {portfolioData.projects.map((project, index) => (
                <div key={project.id} className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:border-blue-300 hover:bg-white/20 transition-all">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={projectImages[index] || project1Image} 
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-200 text-sm rounded-full border border-blue-400/30">
                        {project.category}
                      </span>
                      <Icon name="arrowRight" className="h-5 w-5 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-gray-200 mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-black/30 text-gray-200 text-xs rounded-full border border-white/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="border-t border-white/20 pt-4">
                      <h4 className="font-bold text-white mb-2">Results Achieved:</h4>
                      <ul className="space-y-1">
                        {project.results.map((result, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-200">
                            <Icon name="checkCircle" className="h-4 w-4 text-lime-300 mr-2" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Meet Our Experts</h2>
              <p className="text-lg text-gray-200 max-w-3xl mx-auto">
                Our team of experienced professionals is dedicated to delivering excellence
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamData.members.map((member, index) => (
                <div key={member.id} className="text-center group">
                  <div className="relative mb-6 overflow-hidden rounded-2xl border-2 border-white/20">
                    <img 
                      src={teamImages[index] || teamImage1} 
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div className="text-white text-left">
                        <div className="flex items-center space-x-2 mb-2">
                          <Icon name="star" className="h-4 w-4 text-yellow-400" />
                          <span className="text-sm">{member.experience}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-blue-300 font-medium mb-3">{member.role}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.expertise.map((exp, idx) => (
                      <span key={idx} className="px-3 py-1 bg-black/30 text-gray-200 text-xs rounded-full border border-white/20">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
              <p className="text-lg text-gray-200">Success stories from satisfied customers</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:border-blue-300 transition-all">
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Icon key={i} name="star" className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-200 italic mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-full bg-blue-500/30 flex items-center justify-center mr-4 border border-blue-400/30">
                      <span className="text-blue-300 font-bold">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{testimonial.name}</h4>
                      <p className="text-gray-300 text-sm">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Homepage;