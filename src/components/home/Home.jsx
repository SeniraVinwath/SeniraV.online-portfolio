import React from 'react';
import profileSmall from '../../assets/portfolio/seniya365-portrait-340.webp';
import profileLarge from '../../assets/portfolio/seniya365-portrait-720.webp';
import shapeOne from '../../assets/portfolio/shape-1.webp';
import shapeTwo from '../../assets/portfolio/shape-2.webp';

// Import floating image assets
import img1 from '../../assets/portfolio/float-1.webp';
import img2 from '../../assets/portfolio/float-2.webp';
import img3 from '../../assets/portfolio/float-3.webp';
import img4 from '../../assets/portfolio/float-4.webp';
import img5 from '../../assets/portfolio/float-5.webp';
import img6 from '../../assets/portfolio/float-6.webp';

import { BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

import './home.css';
import FloatingImages from '../floating-images/FloatingImages';
import JobTitleAnimator from '../job-title-animator/JobTitleAnimator';
import CV from '../../assets/Senira_Vinwath_CV.pdf';

export const Home = () => {
  // Array of images for the FloatingImages component
  const floatingImages = [img1, img2, img3, img4, img5, img6];
  
  return (
    <section className='home' id='home'>
      {/* Floating Images Component */}
      <FloatingImages images={floatingImages} />
      
      <div className="home__container container">
        <div className="home__content">
          <p className="home__subtitle text-cs">
            Hello, <span>My Name Is</span>
          </p>
          
          <h1 className='home__title text-cs'>
            <span>Seniya</span> 365
          </h1>
          
          <p className="home__job">
            <span className="text-cs" style={{ color: 'var(--primary-color)' }}>I am</span> <JobTitleAnimator />
          </p>
          
          <p className="home__text">
          I'm Senira Vinwath, a final-year Computer Science undergraduate in Sri Lanka. I co-founded Byte65 and Ceyltra, and I build software to test how AI agents use tools and verify what their actions change.
          </p>
          
          <div className='home__socials'>
            <a href="https://www.linkedin.com/in/senira-vinwath-0732392b7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="home__social-link" aria-label="LinkedIn">
              <BsLinkedin/>
            </a>
            <a href="https://github.com/SeniraVinwath" className="home__social-link" aria-label="GitHub">
              <FaGithub/>
            </a>
            <a href="https://www.instagram.com/seniya_365?igsh=cGJreWpsc2Zsem5q" className="home__social-link" aria-label="Instagram">
              <AiFillInstagram/>
            </a>
          </div>
          
          <div className="home__btns">
            <a download="Senira_Vinwath_CV.pdf" href={CV} className="btn text-cs">Download CV</a>
            
            <a href="#skills" className="hero__link text-cs">My Skills</a>
          </div>
        </div>
        
        <div className="home__img-wrapper">
          <div className="home__banner">
            <img
              src={profileSmall}
              srcSet={profileSmall + ' 340w, ' + profileLarge + ' 720w'}
              sizes="(max-height: 650px) min(30vh, 200px), (max-width: 350px) min(90vw, 250px), (max-width: 480px) min(90vw, 280px), (max-width: 768px) min(90vw, 320px), (max-width: 992px) min(80vw, 400px), min(38vw, 550px)"
              width={720}
              height={838}
              fetchPriority="high"
              decoding="async"
              alt="Stylised portrait of Senira Vinwath"
              className="home__profile"
            />
          </div>
          
          <p className="home__data home__data-one">
            <span className="text-lg">
              2
            </span>
            
            <span className="text-sm text-cs">
              Companies <span>Co-founded</span>
            </span>
          </p>
          
          <p className="home__data home__data-two">
            <span className="text-lg">
              997
            </span>
            
            <span className="text-sm text-cs">
              Rev9 Tests <span>Passed</span>
            </span>
          </p>
          
          <img src={shapeOne} alt="" className="shape shape__1" />
          {/* <img src={shapeOne} alt="" className="shape shape__2" /> */}
          <img src={shapeTwo} alt="" className="shape shape__3" />
        </div>
      </div>
    </section>
  )
};

export default Home;