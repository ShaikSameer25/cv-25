import { BLOG_POSTS } from "../data/portfolioData";
import { BlogThumb } from "./BlogThumb";

export function Blogs({ onSelectBlog }) {
  return (
    <section id="blogs" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            MY <span className="accent">BLOGS</span>
          </h2>
          <p className="section-subtitle">
            Insights on Cloud Engineering, DevOps automation, and full-stack
            architecture
          </p>
        </div>

        <div className="blogs-grid">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="blog-card reveal">
              <div className={`blog-thumb ${post.thumbClass}`}>
                <BlogThumb id={post.id} />
              </div>
              <div className="blog-body">
                <span className="blog-meta">{post.meta}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button
                  type="button"
                  className="blog-read-btn"
                  onClick={() => onSelectBlog(post)}
                >
                  Read Article &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
