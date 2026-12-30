export function useBlogPosts() {
  return useAsyncData('blog-list', () =>
    queryCollection('blog')
      .where('published', '=', true)
      .select('title', 'description', 'path', 'publishedAt', 'author', 'category')
      .order('publishedAt', 'DESC').order('path', 'ASC').all()
  )
}
