export interface Post {
  id: string;
  title: string;
  body: string;
  userId: number;
}

export interface PostType {
  posts: Post[];
}
