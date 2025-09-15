import LikeButton from '@/components/LikeButton';

interface PostPageProps {
  params: {
    slug: string;
  };
}

function getPostBySlug(slug: string) {
  const posts = {
    'meu-primeiro-post': {
      title: 'Meu Primeiro Post',
      content: 'Estou muito feliz em realizar esse projeto!',
      date: '15 de setembro de 2025',
      author: 'Caroliny',
    },
    'coisas-novas': {
      title: 'Gosto de tentar coisas novas',
      content: 'Eu tenho muita felicidade em experimentar coisas novas e viver fora da minha zona de conforto.',
      date: '10 de setembro de 2025',
      author: 'Caroliny',
    },
  };

  return posts[slug as keyof typeof posts];
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return <div>Post não encontrado.</div>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>Data: {post.date} | Autor: {post.author}</p>
      <p>{post.content}</p>
      <LikeButton />
    </div>
  );
}