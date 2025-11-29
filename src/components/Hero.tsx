import { lazy, Suspense } from 'react';
import { Download } from 'lucide-react';
import portfolioData from '../data/portfolio.json';

// Lazy load 3D scene for better performance
const CustomScene3D = lazy(() => import('./CustomScene3D'));

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-b from-wildflower-green/10 to-wildflower-purple/10 dark:from-wildflower-dark dark:to-black px-4 sm:px-6">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content Column */}
          <div className="text-center lg:text-left order-2 lg:order-1 w-full max-w-2xl mx-auto lg:mx-0">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Hi, I'm{" "}
              <span className="text-secondary dark:text-wildflower-purple">
                {portfolioData.name}
              </span>
              <br />
              <span className="text-wildflower-dark dark:text-wildflower-light">
                {portfolioData.position}
              </span>
            </h1>
            <p className="text-lg sm:text-xl mb-8 text-wildflower-dark/80 dark:text-wildflower-light/80">
              {portfolioData.tagLine}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#projects" 
                className="btn-primary w-full sm:w-auto text-center"
              >
                View My Work
              </a>
{/*               <a 
                href={portfolioData.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 bg-wildflower-dark text-wildflower-light dark:bg-wildflower-purple dark:text-wildflower-dark px-6 py-3 rounded-lg hover:opacity[...]
              >
                <Download size={20} />
                Resume
              </a> */}
            </div>
          </div>
          
          {/* 3D Scene Column */}
          <div className="order-1 lg:order-2 w-full">
            <div className="h-[400px] sm:h-[500px] lg:h-[600px] w-full">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-wildflower-purple/20 to-wildflower-green/20 dark:from-wildflower-purple/10 dark:to-wildflower-green/10 rounded-xl">
                    <div className="text-center">
                      <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-wildflower-purple border-t-transparent mb-4"></div>
                      <p className="text-wildflower-dark/70 dark:text-wildflower-light/70">Loading 3D Scene...</p>
                    </div>
                  </div>
                }
              >
                <CustomScene3D className="rounded-xl" />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
