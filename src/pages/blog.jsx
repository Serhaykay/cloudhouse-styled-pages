import React, { useEffect, useState } from "react";
import { client } from "../sanityClient";
import { Link } from "react-router-dom";

import Footer from "../components/Footer";
import { Reveal, Spotlight } from "../components/home/motion";
import { PageHero } from "../components/home/sections";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blog posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await client.fetch(
          `*[_type == "post"]{
            title,
            slug {
              current
            },
            mainImage {
              asset -> {
                url
              }
            },
            publishedAt
          }`
        );
        setPosts(data);
        setLoading(false);
      } catch (err) {
        setError("Error fetching blog posts");
        setLoading(false);
        console.error(err);
      }
    };

    fetchPosts();
  }, []);

  const status = loading ? "Loading posts..." : error || (posts.length === 0 ? "No blog posts found." : "");

  return (
    <div className="bg-mist">
      <PageHero title="Our blog" text="Notes on Shopify, websites and growing a business online." />

      <section className="min-h-[40vh] px-6 py-24">
        {status ? (
          <p role="status" className="py-16 text-center text-lg text-black/60">{status}</p>
        ) : (
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug.current} delay={(i % 3) * 0.08}>
                <Spotlight className="border border-black/10 bg-white hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/10">
                  <Link to={`/blog/${post.slug.current}`} className="flex h-full flex-col">
                    {post.mainImage?.asset?.url && (
                      <img src={post.mainImage.asset.url} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
                    )}
                    <div className="relative flex flex-1 flex-col bg-white p-7">
                      <p className="text-sm text-black/50">{new Date(post.publishedAt).toDateString()}</p>
                      <h2 className="mt-2 font-display text-2xl font-bold leading-snug">{post.title}</h2>
                      <span className="mt-auto pt-6 font-semibold text-brand underline underline-offset-4">Read the post</span>
                    </div>
                  </Link>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
