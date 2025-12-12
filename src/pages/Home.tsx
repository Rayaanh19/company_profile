import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '../components/sections/Hero';
import CompanyOverview from '../components/sections/CompanyOverview';
import Roadmap from '../components/sections/Roadmap';
import MissionVision from '../components/sections/MissionVision';
import Services from '../components/sections/Services';
import Features from '../components/sections/Features';
import Portfolio from '../components/sections/Portfolio';
import DepartmentProjects from '../components/sections/DepartmentProjects';
import Contact from '../components/sections/Contact';

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>ENOCH TECH & TRAINING PVT. LTD. | STEM, Robotics & Academic Projects</title>
        <meta
          name="description"
          content="ENOCH TECH & TRAINING PVT. LTD. offers STEM & Robotics training, academic project development, IoT & AI programs, lab setup, teacher training, and institutional workshops in Hyderabad."
        />
      </Helmet>
      <Hero />
      <CompanyOverview />
      <Roadmap />
      <MissionVision />
      <Services />
      <Features />
      <Portfolio />
      <DepartmentProjects />
      <Contact />
    </>
  );
};

export default Home;
