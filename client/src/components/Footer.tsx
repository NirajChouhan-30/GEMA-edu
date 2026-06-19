import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full rounded-t-xl bg-surface-container-lowest py-section-padding-mobile md:py-16">
      <div className="flex flex-col md:flex-row justify-between items-center px-base md:px-section-padding-desktop max-w-container-max-width mx-auto gap-gutter">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>smart_toy</span>
            <span className="font-headline-sm text-headline-sm font-extrabold text-secondary">ROBO-CAMP</span>
          </div>
          <p className="text-on-surface-variant font-body-md text-center md:text-left max-w-xs">
            © 2024 AI &amp; Robotics Summer Workshop. Sparking curiosity through code.
          </p>
        </div>
        <div className="flex gap-gutter">
          <a className="text-on-surface-variant font-body-md hover:text-tertiary underline transition-all" href="#">Curriculum</a>
          <a className="text-on-surface-variant font-body-md hover:text-tertiary underline transition-all" href="#">Safety</a>
          <a className="text-on-surface-variant font-body-md hover:text-tertiary underline transition-all" href="#">Schedule</a>
          <a className="text-on-surface-variant font-body-md hover:text-tertiary underline transition-all" href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
