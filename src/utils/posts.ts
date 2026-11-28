import { getCollection } from "astro:content";

const isProduction = import.meta.env.MODE === "production";

export const publishedPosts = await getCollection(
  "post",
  (post) => !isProduction || !post.data.isDraft,
);

export const dateSortedPublishedPosts = [...publishedPosts].sort(
  (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
);
export const posts = dateSortedPublishedPosts;

/** Categories assigned to a post, normalized for both legacy strings and lists. */
export const postCategories = (post: (typeof publishedPosts)[number]) =>
  [...new Set(Array.isArray(post.data.category) ? post.data.category : [post.data.category])];

export const categories =
  [
    ...new Set(posts.flatMap((post) => postCategories(post))),
  ].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
