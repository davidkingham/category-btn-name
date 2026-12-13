import { apiInitializer } from "discourse/lib/api";

const TRANSLATION_KEYS = {
  "Image Critiques": "critiques",
  "Abstract Nature Critiques": "critiques",
  "Avian Critiques": "critiques",
  "Human & Fauna Critiques": "critiques",
  "Flora Critiques": "critiques",
  "Landscape Critiques": "critiques",
  "Macro/Close-up Critiques": "critiques",
  "Nightscape & Astro Critiques": "critiques",
  "Non-Nature Critiques": "critiques",
  "Wildlife Critiques": "critiques",
  "Weekly Challenge": "critiques",
  "Image Critiques": "critiques",
  "Project Critiques": "project-critiques",
  "New Member Images": "images",
  "New Member Questions/Help": "help",
  "Discussions": "discussions",
  "Introductions": "introductions",
  "Image Processing Challenge": "processing-challenge",
  "Pro Image Critiques": "critiques",
  "Pro Discussions": "discussions",
  "Pro Project Critiques": "project-critiques",
};

// Core's d-navigation is a Glimmer component now, so the old modifyClass
// override broke every topic list for signed-in members. Core passes the
// button's label through the "create-topic-label" value transformer instead.
export default apiInitializer((api) => {
  api.registerValueTransformer(
    "create-topic-label",
    ({ value, context }) => {
      const key = TRANSLATION_KEYS[context?.category?.name];
      // An empty value means core hides the label (phones). Keep that.
      if (!value || !key) {
        return value;
      }
      return themePrefix(key);
    }
  );
});
