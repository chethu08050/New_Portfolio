import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faDownload, faEye } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import profileImage from '../assets/profile.jpg';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const [showCVModal, setShowCVModal] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([titleRef.current, subtitleRef.current, buttonsRef.current, socialRef.current], {
        opacity: 0,
        y: 50
      });

      // Animation timeline
      const tl = gsap.timeline({ delay: 0.5 });
      
      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      })
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.5")
      .to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.4")
      .to(socialRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out"
      }, "-=0.3");

      // Floating animation for profile image
      gsap.to(".profile-float", {
        y: -20,
        duration: 3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });

      // Particles animation
      gsap.to(".particle", {
        y: -100,
        x: "random(-50, 50)",
        rotation: "random(-180, 180)",
        duration: "random(2, 4)",
        ease: "none",
        repeat: -1,
        stagger: {
          each: 0.2,
          from: "random"
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-gradient-primary rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Content Side */}
        <div className="text-center lg:text-left space-y-8">
          <h1 
            ref={titleRef}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            Hi, I'm{' '}
            <span className="gradient-text">CHETHAN KUMAR HC</span>
          </h1>
          
          <p 
            ref={subtitleRef}
            className="text-xl md:text-2xl text-text-secondary max-w-2xl"
          >
            MERN Stack Developer & AI Enthusiast crafting modern web experiences 
            with cutting-edge technologies
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => scrollToSection('projects')}
              className="btn-hero flex items-center gap-2"
            >
              View My Work
            </button>
            <button 
              onClick={() => setShowCVModal(true)}
              className="btn-secondary flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faDownload} />
              Download CV
            </button>
          </div>

          {/* Social Links */}
          <div ref={socialRef} className="flex gap-6 justify-center lg:justify-start">
            <a 
              href="https://github.com/chethu08050" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-primary-glow transition-colors duration-300 text-2xl"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a 
              href="https://www.linkedin.com/in/chethan-kumar-h-c-3b3907279/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-primary-glow transition-colors duration-300 text-2xl"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
          </div>
        </div>

        {/* Profile Image Side */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="profile-float glass-card p-8 rounded-full">
              <img 
                src={profileImage} 
                alt="CHETHAN KUMAR HC - MERN Stack Developer"
                className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover glow"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-accent rounded-full floating opacity-60"></div>
            <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-gradient-secondary rounded-full floating-delayed opacity-40"></div>
            <div className="absolute top-1/2 -right-8 w-6 h-6 bg-gradient-primary rounded-full floating opacity-50"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="scroll-indicator"></div>
        <button 
          onClick={() => scrollToSection('about')}
          className="mt-4 text-text-secondary hover:text-primary transition-colors duration-300"
        >
          <FontAwesomeIcon icon={faArrowDown} className="animate-bounce" />
        </button>
      </div>

      {/* CV Modal */}
      <Dialog open={showCVModal} onOpenChange={setShowCVModal}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Resume</DialogTitle>
          </DialogHeader>
          
          {!previewMode ? (
            <div className="py-8 text-center space-y-4">
              <p className="text-text-secondary mb-6">
                Would you like to download or preview your resume?
              </p>
              <DialogFooter className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = '/resume.pdf';
                    link.download = 'CHETHAN_KUMAR_HC_Resume.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    setShowCVModal(false);
                  }}
                  className="btn-secondary flex items-center gap-2 justify-center"
                >
                  <FontAwesomeIcon icon={faDownload} />
                  Download
                </button>
                <button
                  onClick={() => setPreviewMode(true)}
                  className="btn-hero flex items-center gap-2 justify-center"
                >
                  <FontAwesomeIcon icon={faEye} />
                  Preview
                </button>
              </DialogFooter>
            </div>
          ) : (
            <div className="w-full h-[60vh] border border-glass-border rounded-lg overflow-hidden">
              <iframe
                src="/resume.pdf#toolbar=0"
                title="Resume Preview"
                className="w-full h-full"
              />
            </div>
          )}

          {previewMode && (
            <DialogFooter>
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/resume.pdf';
                  link.download = 'CHETHAN_KUMAR_HC_Resume.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  setShowCVModal(false);
                }}
                className="btn-secondary flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faDownload} />
                Download
              </button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default HeroSection;