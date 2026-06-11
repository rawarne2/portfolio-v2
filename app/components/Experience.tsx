'use client';

import React from 'react';
import SectionShell from './SectionShell';
import Timeline from './Timeline';
import { validatedData } from '../lib/data';

export default function Experience({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) {
  return (
    <SectionShell id='experience' title='Experience' sectionRef={sectionRef}>
      <Timeline items={validatedData.experienceData} />
    </SectionShell>
  );
}
