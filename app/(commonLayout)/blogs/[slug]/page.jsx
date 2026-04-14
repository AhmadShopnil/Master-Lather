import { getSingleBlog, getBlogs } from "@/lib/fetchApis";
import Container from "@/app/components/Common/Container";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home, Calendar, User, ArrowLeft, ArrowRight } from "lucide-react";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getSingleBlog(slug);
  return {
    title: `${blog?.name || "Blog"} | Master Lather`,
    description:
      blog?.meta_description ||
      blog?.sub_title ||
      `Read ${blog?.name} on Master Lather blog.`,
  };
}

export default async function SingleBlogPage({ params }) {
  const { slug } = await params;
  const blog = await getSingleBlog(slug);
  const allBlogs = await getBlogs();

  // Filter out current blog from related blogs
  const relatedBlogs = allBlogs
    ?.filter((b) => b?.slug !== slug)
    ?.slice(0, 3);

  const authorName = blog?.author?.full_name || "Master Lather";
  const authorAvatar = blog?.author?.avatar;
  const postDate = blog?.post_date;
  const featuredImage = blog?.featured_image;

  return (
    <div className="min-h-screen bg-[var(--ml-bg)]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <Container>
          <nav className="flex items-center gap-2 text-[10px] md:text-sm text-gray-500 py-4 overflow-x-auto whitespace-nowrap scrollbar-hide uppercase tracking-widest font-bold">
            <Link
              href="/"
              className="hover:text-[var(--ml-orange)] flex items-center gap-1 transition-colors"
            >
              <Home size={14} />
              <span>Home</span>
            </Link>
            <ChevronRight size={12} className="text-gray-300" />
            <Link
              href="/"
              className="hover:text-[var(--ml-orange)] transition-colors"
            >
              Blogs
            </Link>
            <ChevronRight size={12} className="text-gray-300" />
            <span className="text-[var(--ml-brown-dark)] truncate max-w-[250px]">
              {blog?.name}
            </span>
          </nav>
        </Container>
      </div>

      {/* Hero / Featured Image */}
      {featuredImage && (
        <div className="relative w-full h-[300px] md:h-[480px] lg:h-[560px] overflow-hidden bg-secondary">
          <Image
            src={featuredImage}
            alt={blog?.name || "Blog post"}
            fill
            className="object-cover opacity-90"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

          {/* Title overlay on image */}
          <Container className="relative h-full flex items-end pb-10 md:pb-14 z-10">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4 drop-shadow-lg">
                {blog?.name}
              </h1>
              {blog?.sub_title && blog.sub_title !== blog.name && (
                <p className="text-sm md:text-base text-white/80 font-medium mb-5">
                  {blog?.sub_title}
                </p>
              )}
              <div className="flex items-center gap-6 text-white/70">
                <div className="flex items-center gap-2">
                  {authorAvatar ? (
                    <Image
                      src={authorAvatar}
                      alt={authorName}
                      width={32}
                      height={32}
                      className="rounded-full border-2 border-white/30"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <User size={16} className="text-white/70" />
                    </div>
                  )}
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {authorName}
                  </span>
                </div>
                {postDate && (
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {postDate}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </div>
      )}

      {/* Article Content */}
      <Container className="py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Main Content */}
          <article className="lg:col-span-8">
            {/* If no featured image, show title here */}
            {!featuredImage && (
              <div className="mb-10">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-secondary leading-tight mb-4">
                  {blog?.name}
                </h1>
                {blog?.sub_title && blog.sub_title !== blog.name && (
                  <p className="text-gray-500 font-medium mb-5">
                    {blog?.sub_title}
                  </p>
                )}
                <div className="flex items-center gap-6 text-gray-400">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <User size={16} className="text-gray-400" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {authorName}
                    </span>
                  </div>
                  {postDate && (
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        {postDate}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Blog Body */}
            <div className="bg-white border border-gray-100 shadow-sm p-6 md:p-10 lg:p-12">
              {blog?.description ? (
                <div
                  className="prose prose-lg max-w-none
                    prose-headings:font-black prose-headings:text-secondary prose-headings:leading-tight
                    prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                    prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                    prose-p:text-gray-600 prose-p:leading-[1.9] prose-p:font-medium prose-p:mb-5
                    prose-a:text-[var(--ml-orange)] prose-a:font-bold prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-secondary
                    prose-img:rounded-sm prose-img:shadow-sm
                    prose-li:text-gray-600 prose-li:font-medium
                    prose-blockquote:border-l-4 prose-blockquote:border-[var(--ml-orange)] prose-blockquote:bg-[var(--ml-cream)] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:not-italic"
                  dangerouslySetInnerHTML={{ __html: blog.description }}
                />
              ) : (
                <p className="text-gray-400 italic text-center py-12">
                  No content available for this post.
                </p>
              )}
            </div>

            {/* Post Navigation */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {blog?.previous_post_slug ? (
                <Link
                  href={`/blogs/${blog.previous_post_slug}`}
                  className="group flex items-center gap-3 bg-white border border-gray-100 p-5 hover:border-[var(--ml-orange)] transition-all"
                >
                  <ArrowLeft
                    size={18}
                    className="text-gray-300 group-hover:text-[var(--ml-orange)] transition-colors shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">
                      Previous
                    </span>
                    <span className="text-xs font-bold text-secondary group-hover:text-[var(--ml-orange)] transition-colors">
                      Previous Post
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {blog?.next_post_slug ? (
                <Link
                  href={`/blogs/${blog.next_post_slug}`}
                  className="group flex items-center justify-end gap-3 bg-white border border-gray-100 p-5 hover:border-[var(--ml-orange)] transition-all text-right"
                >
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">
                      Next
                    </span>
                    <span className="text-xs font-bold text-secondary group-hover:text-[var(--ml-orange)] transition-colors">
                      Next Post
                    </span>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-gray-300 group-hover:text-[var(--ml-orange)] transition-colors shrink-0"
                  />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-8">
              {/* Author Card */}
              <div className="bg-white border border-gray-100 shadow-sm p-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[var(--ml-cream)] flex items-center justify-center overflow-hidden border-2 border-orange-100">
                  {authorAvatar ? (
                    <Image
                      src={authorAvatar}
                      alt={authorName}
                      width={80}
                      height={80}
                      className="object-cover"
                    />
                  ) : (
                    <User size={32} className="text-[var(--ml-orange)]" />
                  )}
                </div>
                <h4 className="text-sm font-black uppercase tracking-widest text-secondary mb-1">
                  {authorName}
                </h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Author
                </p>
              </div>

              {/* Related Blogs */}
              {relatedBlogs?.length > 0 && (
                <div className="bg-white border border-gray-100 shadow-sm p-6">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-secondary mb-6 pb-3 border-b border-gray-50">
                    More Stories
                  </h3>
                  <div className="space-y-5">
                    {relatedBlogs.map((related, idx) => (
                      <Link
                        key={idx}
                        href={`/blogs/${related?.slug}`}
                        className="group flex gap-4 items-start"
                      >
                        {related?.featured_image && (
                          <div className="relative w-20 h-20 shrink-0 overflow-hidden bg-[var(--ml-cream)] border border-gray-50">
                            <Image
                              src={related.featured_image}
                              alt={related?.name || ""}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-secondary leading-snug line-clamp-2 group-hover:text-[var(--ml-orange)] transition-colors">
                            {related?.name}
                          </h4>
                          {related?.post_date && (
                            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-wider mt-1.5 block">
                              {related.post_date}
                            </span>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
