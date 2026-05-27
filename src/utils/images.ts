import bannerAdTutoring from "../assets/images/banner-ad-tutoring.jpg";
import campusReference from "../assets/images/campus-reference.jpg";
import communityDiscussion from "../assets/images/community-discussion.jpg";
import experienceLibrary from "../assets/images/experience-library.jpg";
import heroStudyDesk from "../assets/images/hero-study-desk.jpg";
import parentStudentNotes from "../assets/images/parent-student-notes.jpg";
import priceReference from "../assets/images/price-reference.jpg";
import trialLesson from "../assets/images/trial-lesson.jpg";

const imageMap: Record<string, string> = {
  "banner-ad-tutoring.jpg": bannerAdTutoring,
  "campus-reference.jpg": campusReference,
  "community-discussion.jpg": communityDiscussion,
  "experience-library.jpg": experienceLibrary,
  "hero-study-desk.jpg": heroStudyDesk,
  "parent-student-notes.jpg": parentStudentNotes,
  "price-reference.jpg": priceReference,
  "trial-lesson.jpg": trialLesson,
  "home-entry-student-tutor.jpg": trialLesson,
  "home-entry-student.jpg": trialLesson,
  "home-entry-independent-teacher.jpg": experienceLibrary,
  "home-entry-parent.jpg": parentStudentNotes,
  "home-entry-price.jpg": priceReference,
  "home-preview-price.jpg": priceReference,
  "home-preview-community.jpg": communityDiscussion,
  "home-preview-experience.jpg": experienceLibrary,
  "home-business-cooperation.jpg": bannerAdTutoring,
  "community-hero-discussion.jpg": communityDiscussion,
  "price-hero-campus.jpg": campusReference,
  "price-notebook-calculator.jpg": priceReference,
  "experience-library-hero.jpg": experienceLibrary,
  "experience-article-1.jpg": trialLesson,
  "experience-article-2.jpg": parentStudentNotes,
  "experience-article-3.jpg": priceReference,
  "create-post-hero.jpg": heroStudyDesk,
  "experience-trial-lesson.jpg": trialLesson,
  "experience-parent-template.jpg": parentStudentNotes,
  "experience-price-talk.jpg": priceReference,
  "experience-online-offline.jpg": experienceLibrary,
  "student-tutor-notes.jpg": trialLesson,
  "price-calculator-table.jpg": priceReference
};

export const getImageSrc = (filename?: string) => (filename ? imageMap[filename] : undefined);
