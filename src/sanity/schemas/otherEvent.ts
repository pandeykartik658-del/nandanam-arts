import { defineType, defineField } from "sanity";

// Entries for the carousel on the Other Events page (/events).
// Works like a Leela edition: one card per entry, with a photo gallery.
export const otherEvent = defineType({
  name: "otherEvent",
  title: "Other Events",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "text",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "images",
      title: "Photos (Max 8)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (Rule) => Rule.required().min(1).max(8),
    }),
  ],
  preview: {
    select: { title: "title", media: "images.0" },
  },
});
