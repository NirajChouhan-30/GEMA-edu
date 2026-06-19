import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BackgroundShader from '../components/BackgroundShader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import  herodog  from "../assets/herodog.png";

export const LandingPage: React.FC = () => {
  useEffect(() => {
    // Intersection Observer for scroll reveal
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    // Sticky header transition
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('shadow-md', 'bg-surface/95');
          header.classList.remove('shadow-sm', 'bg-surface/80');
        } else {
          header.classList.add('shadow-sm', 'bg-surface/80');
          header.classList.remove('shadow-md', 'bg-surface/95');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="text-on-surface font-body-md selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen relative">
      {/* Dynamic WebGL Background Shader - fixed, sits below all content */}
      <BackgroundShader />
      
      {/* Content wrapper to ensure it's above background */}
      <div className="relative z-10">
        {/* Top Navigation Bar */}
        <Navbar />

      <main className="pt-20 overflow-x-hidden">
        {/* Hero Section */}
        <section className="py-section-padding-desktop reveal animate-in">
          <div className="max-w-container-max-width mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 items-center gap-16">
            <div className="flex flex-col items-start gap-6 hero-float">
              <span className="bg-tertiary-fixed text-on-tertiary-fixed px-4 py-1.5 rounded-full text-label-bold inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                Summer 2024 Enrollment Open
              </span>
              <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
                Shape the Future with <span className="text-primary">AI &amp; Robotics</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                Unlock your child's potential in our immersive summer workshop. From building intelligent robots to mastering Python, we make high-tech learning an unforgettable adventure.
              </p>
              <div className="flex gap-4 pt-4">
                <Link className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-bold btn-shadow active:scale-95 transform transition-all hover:bg-primary-container text-lg" to="/register">Enroll Now</Link>
                <a className="border-2 border-outline-variant text-on-surface-variant px-10 py-4 rounded-full font-label-bold hover:bg-surface-container-low active:scale-95 transform transition-all text-lg" href="#curriculum">Learn More</a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -z-10 w-full h-full bg-primary-fixed/30 blur-[100px] rounded-full"></div>
              <div className="relative w-full h-full flex justify-center items-center hero-float">
                <img 
                  src={herodog} 
                  alt="Cute coding robot illustration" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto max-w-md md:max-w-full object-contain drop-shadow-2xl hero-float rounded-lg" 
                  style={{ animationDuration: '3.5s', animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="pb-section-padding-desktop reveal animate-in">
          <div className="max-w-container-max-width mx-auto px-gutter">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
              <div className="bg-surface-container-lowest p-6 rounded-3xl soft-card-shadow text-center border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary text-4xl mb-3 block">child_care</span>
                <div className="font-headline-sm text-headline-sm text-on-surface">Ages 8-15</div>
                <div className="text-on-surface-variant text-label-bold uppercase tracking-wider text-xs">Target Group</div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-3xl soft-card-shadow text-center border border-outline-variant/30">
                <span className="material-symbols-outlined text-secondary text-4xl mb-3 block">schedule</span>
                <div className="font-headline-sm text-headline-sm text-on-surface">4 Weeks</div>
                <div className="text-on-surface-variant text-label-bold uppercase tracking-wider text-xs">Duration</div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-3xl soft-card-shadow text-center border border-outline-variant/30">
                <span className="material-symbols-outlined text-tertiary text-4xl mb-3 block">laptop_mac</span>
                <div className="font-headline-sm text-headline-sm text-on-surface">Online</div>
                <div className="text-on-surface-variant text-label-bold uppercase tracking-wider text-xs">Learning Mode</div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-3xl soft-card-shadow text-center border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary text-4xl mb-3 block">payments</span>
                <div className="font-headline-sm text-headline-sm text-on-surface">$299</div>
                <div className="text-on-surface-variant text-label-bold uppercase tracking-wider text-xs">Early Bird Fee</div>
              </div>
            </div>
          </div>
        </section>

        {/* Workshop At A Glance (Bento Grid) */}
        <section className="py-section-padding-desktop bg-surface-container-low reveal animate-in" id="curriculum">
          <div className="max-w-container-max-width mx-auto px-gutter">
            <div className="text-center mb-16">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-4">Workshop at a Glance</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Discover a premium online experience designed to foster innovation, collaboration, and critical thinking.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-[32px] border border-outline-variant/30 bento-inner flex flex-col justify-end relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8">
                  <span className="material-symbols-outlined text-8xl text-primary/10 group-hover:scale-110 transition-transform">interactive_space</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-2">Live Interactive Sessions</h3>
                <p className="text-on-surface-variant max-w-md">Engage with expert mentors in real-time. Small class sizes ensure every student gets the attention they deserve.</p>
              </div>
              <div className="bg-secondary-container p-8 rounded-[32px] bento-inner flex flex-col justify-between group overflow-hidden relative">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <span className="material-symbols-outlined text-white text-5xl relative z-10">event</span>
                <div className="relative z-10">
                  <h3 className="font-headline-sm text-headline-sm text-on-secondary-container mb-1">July 1 - July 28</h3>
                  <p className="text-on-secondary-container/80">Batch 01 Enrollment</p>
                </div>
              </div>
              <div className="bg-tertiary-container p-8 rounded-[32px] bento-inner flex flex-col justify-between group overflow-hidden relative">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <span className="material-symbols-outlined text-white text-5xl relative z-10">auto_awesome</span>
                <div className="relative z-10">
                  <h3 className="font-headline-sm text-headline-sm text-on-tertiary-container mb-1">AI Projects</h3>
                  <p className="text-on-tertiary-container/80">Build real world apps</p>
                </div>
              </div>
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-[32px] border border-outline-variant/30 bento-inner flex flex-col justify-end relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8">
                  <span className="material-symbols-outlined text-8xl text-secondary/10 group-hover:rotate-12 transition-transform">workspace_premium</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-secondary mb-2">STEM Certified Curriculum</h3>
                <p className="text-on-surface-variant max-w-md">Our curriculum is designed by industry experts to meet international STEM standards for K-12 education.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-section-padding-desktop reveal animate-in" id="outcomes">
          <div className="max-w-container-max-width mx-auto px-gutter">
            <div className="text-center mb-16">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-4">What Students Will Master</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Beyond code, we teach the skills that define the innovators of tomorrow.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Fundamentals */}
              <div className="p-8 rounded-[32px] bg-primary-fixed/20 border border-primary-fixed group soft-card-shadow reveal reveal-stagger-1 animate-in">
                <div className="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center mb-6 group-hover:rotate-[360deg] transition-transform duration-700">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>badge</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">Fundamentals</h3>
                <p className="text-on-surface-variant">Mastering the core principles of artificial intelligence, machine learning, and hardware logic.</p>
              </div>
              {/* Robotics */}
              <div className="p-8 rounded-[32px] bg-secondary-fixed/20 border border-secondary-fixed group soft-card-shadow reveal reveal-stagger-2 animate-in">
                <div className="w-14 h-14 rounded-2xl bg-secondary text-on-secondary flex items-center justify-center mb-6 group-hover:rotate-[360deg] transition-transform duration-700">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>precision_manufacturing</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">Robotics</h3>
                <p className="text-on-surface-variant">Designing and assembling virtual and physical robots with sensory feedback systems.</p>
              </div>
              {/* Programming */}
              <div className="p-8 rounded-[32px] bg-tertiary-fixed/20 border border-tertiary-fixed group soft-card-shadow reveal reveal-stagger-3 animate-in">
                <div className="w-14 h-14 rounded-2xl bg-tertiary text-on-tertiary flex items-center justify-center mb-6 group-hover:rotate-[360deg] transition-transform duration-700">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>terminal</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">Programming</h3>
                <p className="text-on-surface-variant">Writing clean, efficient code in Python and block-based languages to control complex systems.</p>
              </div>
              {/* Problem Solving */}
              <div className="p-8 rounded-[32px] bg-primary-fixed/20 border border-primary-fixed group soft-card-shadow reveal reveal-stagger-4 md:col-start-1 animate-in">
                <div className="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center mb-6 group-hover:rotate-[360deg] transition-transform duration-700">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">Problem Solving</h3>
                <p className="text-on-surface-variant">Applying algorithmic thinking to decompose complex challenges into manageable solutions.</p>
              </div>
              {/* Creativity */}
              <div className="p-8 rounded-[32px] bg-secondary-fixed/20 border border-secondary-fixed group soft-card-shadow reveal reveal-stagger-5 md:col-start-2 animate-in">
                <div className="w-14 h-14 rounded-2xl bg-secondary text-on-secondary flex items-center justify-center mb-6 group-hover:rotate-[360deg] transition-transform duration-700">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>palette</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">Creativity</h3>
                <p className="text-on-surface-variant">Using technology as a canvas for self-expression through digital art and creative coding projects.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-section-padding-desktop bg-surface-container-low reveal animate-in" id="faq">
          <div className="max-w-3xl mx-auto px-gutter">
            <div className="text-center mb-12">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              <details className="group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 transition-all duration-300" open>
                <summary className="flex justify-between items-center p-6 cursor-pointer font-label-bold text-on-surface list-none">
                  Do we need any special equipment for the workshop?
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant border-t border-outline-variant/10">
                  For the online track, a modern laptop and stable internet connection are all you need. We provide access to all necessary simulation software and cloud-based coding environments.
                </div>
              </details>
              <details className="group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 transition-all duration-300">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-label-bold text-on-surface list-none">
                  Is there a certificate of completion?
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant border-t border-outline-variant/10">
                  Yes! Every student receives a digital STEM-certified certificate and a personalized project portfolio to showcase their work to schools and future programs.
                </div>
              </details>
              <details className="group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 transition-all duration-300">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-label-bold text-on-surface list-none">
                  What is the age requirement?
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant border-t border-outline-variant/10">
                  Our standard program is designed for ages 8 to 15. Students are grouped into smaller cohorts based on their age and prior experience levels to ensure optimal learning.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* Registration CTA Section */}
        <section className="py-section-padding-desktop reveal animate-in" id="register">
          <div className="max-w-container-max-width mx-auto px-gutter">
            <div className="bg-surface-container-lowest rounded-[40px] soft-card-shadow p-base md:p-section-padding-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center overflow-hidden border border-outline-variant/30 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Secure Your Spot Today</h2>
                <p className="text-on-surface-variant mb-8 font-body-lg">Limited seats available for the Summer Batch. Fill out the form and our admissions team will contact you with the next steps.</p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-tertiary">check_circle</span>
                    Priority access to recorded sessions
                  </li>
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-tertiary">check_circle</span>
                    Exclusive invitation to our STEM community
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-center md:items-start gap-6 relative z-10">
                <Link to="/register" className="bg-primary text-on-primary px-12 py-5 rounded-2xl font-label-bold text-xl btn-shadow active:scale-[0.98] transform transition-all hover:bg-primary-container inline-flex items-center gap-3">
                  Register Now
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
                <p className="text-xs text-on-surface-variant">Limited spots available for the Summer 2024 cohort.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
      </div>
    </div>
  );
};

export default LandingPage;
