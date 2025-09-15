import Link from 'next/link';

interface PostCardProps {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}

export default function PostCard({ title, excerpt, date, slug }: PostCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-xl font-semibold mb-2 text-[#450920]">
        <Link href={`/posts/${slug}`} className="hover:text-[#FFCAD4]">
          {title}
        </Link>
      </h2>
      <p className="text-gray-600 mb-4">{excerpt}</p>
      <span className="text-sm text-gray-400">{date}</span>
    </div>
  );
}