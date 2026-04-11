interface Post {
  title: string;
  body: string;
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="p-4 rounded-lg shadow-sm flex flex-col">
      <h4>{post.title}</h4>
      <p>{post.body}</p>
    </div>
  );
}
