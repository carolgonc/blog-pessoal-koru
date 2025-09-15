import PostCard from '@/components/PostCard';

const posts = [
  {
    slug: 'meu-primeiro-post',
    title: 'Meu Primeiro Post',
    excerpt: 'Este é o resumo do meu primeiro post no blog.',
    date: '15 de setembro de 2025',
  },
  {
    slug: 'coisas-novas',
    title: 'Gosto de tentar coisas novas',
    excerpt: 'Saindo da zona de conforto!',
    date: '10 de setembro de 2025',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-6">Postagens</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            slug={post.slug}
          />
        ))}
      </div>
    </div>
  );
}