import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { client } from "../sanityClient";
import { PortableText } from "@portabletext/react";
import toast from 'react-hot-toast';

import Footer from "../components/Footer";
import { Arrow, primaryClass } from "../components/home/buttons";
import { PageHero, fieldClass } from "../components/home/sections";

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    if (slug) {
      // Fetch the blog post
      client
        .fetch(
          `*[_type == "post" && slug.current == $slug][0]{
            title,
            publishedAt,
            mainImage {
              asset -> {
                url
              }
            },
            body
          }`,
          { slug }
        )
        .then((data) => {
          setPost(data);
          setLoading(false);
        })
        .catch(console.error);

      // Fetch comments for this post
      client
        .fetch(
          `*[_type == "comment" && post->slug.current == $slug]{
            _id,
            name,
            comment,
            _createdAt
          }`,
          { slug }
        )
        .then((commentsData) => setComments(commentsData))
        .catch(console.error);
    }
  }, [slug]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();

    if (!name || !commentText) {
      toast.error("Please fill out both fields.");
      return;
    }

    const newComment = {
      _type: "comment",
      name,
      comment: commentText,
      post: {
        _type: "reference",
        _ref: post._id,
      },
    };

    client
      .create(newComment)
      .then((createdComment) => {
        // After successful creation, update comments list
        setComments((prevComments) => [
          ...prevComments,
          createdComment, // Use the response to get the correct _id and _createdAt
        ]);
        setName("");
        setCommentText("");
        toast.success("Comment added successfully!");
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to add comment.");
      });
  };

  if (loading || !post) {
    return <PageHero title={loading ? "Loading..." : "Post not found"} />;
  }

  return (
    <div className="bg-white">
      <PageHero title={post.title} text={new Date(post.publishedAt).toDateString()}>
        <Link to="/blog" className="font-semibold underline underline-offset-4">Back to the blog</Link>
      </PageHero>

      <article className="mx-auto max-w-3xl px-6 py-20">
        {post.mainImage?.asset?.url && (
          <img src={post.mainImage.asset.url} alt={post.title} className="mb-12 max-h-[500px] w-full rounded-3xl object-cover" />
        )}
        <div className="max-w-none [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-black/70 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:text-black/70 [&_a]:text-brand [&_a]:underline [&_address]:mt-4 [&_address]:not-italic">
          <PortableText value={post.body} />
        </div>

        <section className="mt-20 border-t border-black/10 pt-12">
          <h2 className="font-display text-3xl font-extrabold">Comments</h2>
          {comments.length > 0 ? (
            <ul className="mt-8 space-y-4">
              {comments.map((comment) => (
                <li key={comment._id} className="rounded-2xl bg-mist p-5">
                  <p className="font-semibold">{comment.name}</p>
                  <p className="text-sm text-black/50">{new Date(comment._createdAt).toDateString()}</p>
                  <p className="mt-2">{comment.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-black/60">No comments yet. Be the first to comment!</p>
          )}

          <h3 className="mt-12 font-display text-2xl font-bold">Leave a comment</h3>
          <form className="mt-6 space-y-5" onSubmit={handleCommentSubmit}>
            <label className="block text-sm font-semibold">
              Name
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold">
              Comment
              <textarea rows="4" required value={commentText} onChange={(e) => setCommentText(e.target.value)} className={fieldClass} />
            </label>
            <button type="submit" className={primaryClass}>Post comment<Arrow /></button>
          </form>
        </section>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPost;
