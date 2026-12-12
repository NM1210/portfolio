import React, { useContext } from 'react';
import { AppContext, SECTIONS } from '../../context/AppContext';
import Profile        from '../Sections/Profile';
import Skills         from '../Sections/Skills';
import Projects       from '../Sections/Projects';
import Experience     from '../Sections/Experience';
import Certifications from '../Sections/Certifications';
import External       from '../Sections/External';

const SECTION_MAP = {
  [SECTIONS.PROFILE]:        Profile,
  [SECTIONS.SKILLS]:         Skills,
  [SECTIONS.PROJECTS]:       Projects,
  [SECTIONS.EXPERIENCE]:     Experience,
  [SECTIONS.CERTIFICATIONS]: Certifications,
  [SECTIONS.EXTERNAL]:       External,
};

export default function MainView() {
  const { activeSection, externalFocus } = useContext(AppContext);
  const SectionComponent = SECTION_MAP[activeSection] ?? Profile;

  return (
    <main className="main-view" id="main-view">
      <SectionComponent key={activeSection} externalFocus={externalFocus} />
    </main>
  );
}
