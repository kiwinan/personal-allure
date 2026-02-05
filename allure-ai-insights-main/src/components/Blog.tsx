import { Button } from "./ui/button";

const Blog = () => {
  const posts = [
    {
      title: "The Future of AI in Aesthetic Medicine",
      excerpt: "Exploring how AI is transforming patient care and treatment planning...",
    },
    {
      title: "Understanding Facial Symmetry Analysis",
      excerpt: "A deep dive into how we measure and analyze facial symmetry...",
    },
    {
      title: "Case Study: Improving Patient Outcomes",
      excerpt: "How clinics are using IrisAthena to enhance patient consultations...",
    },
  ];

  return (
    <section id="blog" className="py-20 bg-background">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Latest from Our Blog</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stay updated with the latest insights on AI in healthcare, facial analysis, and industry trends.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group rounded-lg border bg-card overflow-hidden shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-video bg-muted"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                <a
                  href="#"
                  className="text-primary hover:underline font-medium inline-flex items-center"
                >
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg">View All Posts</Button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
