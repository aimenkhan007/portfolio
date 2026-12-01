import { profile } from "@/data/profile";

/*
  Intro curtain: pure CSS. A mono counter runs 00→100 while a rule grows, then
  the panel lifts. An inline script in layout.tsx marks <html data-intro="done">
  after the first visit in a tab session so it only plays once.
*/
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="label flex justify-between">
        <span>{profile.name}</span>
        <span>{profile.role}</span>
      </div>
      <div>
        <div className="intro-count" />
        <div className="intro-bar mt-4" />
      </div>
    </div>
  );
}
