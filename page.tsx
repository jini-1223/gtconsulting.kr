import { getPostBySlug } from '@/lib/posts'

type Params = { params: { slug: string } }

export async function generateMetadata({ params }: Params) {
  const post = await getPostBySlug(params.slug)
  return { title: post?.title ?? '글' }
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getPostBySlug(params.slug)
  if (!post) return <div className="container section">글을 찾을 수 없어요.</div>
  return (
    <section className="section">
      <div className="container prose max-w-none">
        <h1 className="h1 mb-4">{post.title}</h1>
        <div className="text-sm text-gray-500 mb-8">{post.date}</div>
        <article dangerouslySetInnerHTML={{ __html: post.html }} />
      </div>
    </section>
  )
}
