document.addEventListener('DOMContentLoaded', () => {
  const resumeBtn = document.getElementById('viewResumeBtn');
  const skillsBtn = document.getElementById('toggleSkillsBtn');
  const skillsSection = document.getElementById('collapsibleSkills');

  // Open resume in a new tab
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      window.open('/resume.html', '_blank', 'noopener,noreferrer');
    });
  }

  // Toggle skills panel (distinct "Open Skills" button)
  if (skillsBtn && skillsSection) {
    const updateA11y = (isOpen) => {
      skillsBtn.setAttribute('aria-expanded', String(isOpen));
      skillsSection.setAttribute('aria-hidden', String(!isOpen));
      skillsBtn.textContent = isOpen ? 'Hide Skills' : 'Open Skills';
    };

    // Initial state
    updateA11y(false);

    skillsBtn.addEventListener('click', () => {
      const nowOpen = !skillsSection.classList.contains('is-visible');
      skillsSection.classList.toggle('is-visible', nowOpen);
      updateA11y(nowOpen);
    });
  }
});
