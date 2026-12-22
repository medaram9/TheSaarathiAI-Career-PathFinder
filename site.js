// Career Pathfinder: the start of the script on every page. The pages work without it.
// Every feature lives in its own file in js/ (js/README.md says which file owns what). Each page
// loads those files first, in the order js/README.md lists, and this file last, because it starts
// them in the order they depend on each other.

applySettings();
markHours();
addEventListener('scroll', markScrolled, { passive: true });
markScrolled();
showTimeline();

const planner = $('.planner');
if (planner) new Planner(planner);

const trackKey = $('[data-modules]')?.dataset.modules;
if (trackKey) {
  const track = new Track(trackKey);
  const level = $('.level');
  if (level) new SkillCheck(track, level);
  const projects = $$('.project[data-hours]');
  if (projects.length) new ProjectPlans(track, projects);
  track.showPlan();
  const columns = $('.columns');
  const top = $('.track-top');
  if (columns && top && track.strip) new AppScreen(track, columns, top);
  sideNav();
}

// Icons and info buttons go on last, after the app screen has moved things into place.
decorate();
typeTitle();
new SettingsDialog();
autoHideBar();
