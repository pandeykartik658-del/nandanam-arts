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
      name: "date",
      title: "Date",
      type: "date",
      description: "Optional. Shown on the card; entries are sorted newest first.",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "Optional. e.g. 'Ranga Shankara, Bengaluru'",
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
  orderings: [
    {
      title: "Date, Newest first",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "date", media: "images.0" },
  },
});
