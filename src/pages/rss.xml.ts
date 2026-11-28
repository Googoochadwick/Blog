import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { contentSlug } from "@/utils/slug";
import { withBase } from "@/utils/base";
import { postCategories, posts } from "@/utils/posts";

export const GET: APIRoute = async (context) => {
  const site = context.site?.toString() ?? "http://localhost:4321/";
  const config = await getEntry("config", "site");
  const brand = config?.data.brand;

  const response = await rss({
    title: `${brand?.name ?? "Dax"} Blog`,
    description: brand?.description ?? "Latest posts",
    site,
    items: posts.map((post) => ({
      title: post.data.headline,
      description: post.data.excerpt ?? post.data.subHeadline,
      pubDate: post.data.publishDate,
      link: withBase(`/posts/${contentSlug(post.id)}/`),
      categories: postCategories(post).filter(
        (category): category is string => typeof category === "string",
      ),
    })),
  });
  const xml = (await response.text()).replace(
    "<channel>",
    '<channel xmlns:atom="http://www.w3.org/2005/Atom"><atom:link href="'
      + new URL("rss.xml", site).href
      + '" rel="self" type="application/rss+xml" />',
  );
  return new Response(xml, response);
};
