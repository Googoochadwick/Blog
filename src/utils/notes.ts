import { getCollection } from "astro:content";

export const notes = await getCollection("note");

export const dateSortedNotes = [...notes].sort(
  (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
);
export const sortedNotes = dateSortedNotes;

export const noteCategories =
  [...new Set(sortedNotes.map((note) => note.data.category))].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" }),
  );
