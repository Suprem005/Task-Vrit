"use client";
import PostCard from "@/app/component-card-svg/card/PostCard";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import $axios from "@/lib/axios";
import { setPosts } from "@/redux/post/postSlice";
import { Post } from "@/redux/post/postTypes";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

interface PostResponseType {
  id: number;
  title: string;
  body: string;
}

interface GlobalStore {
  posts: {
    posts: Post[];
  };
}

const UserPostDetails = () => {
  // Get id from the URL params object
  const params = useParams();
  const userId = params.id;

  const dispatch = useDispatch();
  // get data from global store
  const posts = useSelector((state: GlobalStore) => {
    return state.posts.posts;
  });
  const [loadingApi, setLoadingApi] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchUsersPost = async () => {
      // checking if userId there or not
      if (!userId) return;
      try {
        setLoadingApi(true);
        setError("");
        // fetching data
        const res = await $axios.get<Post[]>(`/posts?userId=${userId}`);
        const apiPost = res.data;

        // get posts from localstorage (added posts)
        const storedData = localStorage.getItem("posts");
        const localPosts: Post[] = storedData ? JSON.parse(storedData) : [];

        // filter the post of this user only

        const userLocalPosts = localPosts.filter(
          (localPosts) =>
            localPosts.userId === Number(userId) &&
            !apiPost.find((apiPost) => apiPost.id === localPosts.id),
        );

        // combine posts but local post 1st
        const combinedPosts = [...userLocalPosts, ...apiPost];

        // update Redux stroe with updated posts

        dispatch(setPosts(combinedPosts));
      } catch (error) {
        setError("Error fetching the posts.");
        console.log(error);
      } finally {
        setLoadingApi(false);
      }
    };
    fetchUsersPost();
  }, [userId, dispatch]); // runs when id changes or any update on posts

  return (
    <div className="flex flex-col p-2">
      <div className="flex justify-between items-center p-6">
        <div>
          <h1 className="text-3xl font-bold">Posts for User {userId}</h1>
        </div>
        <div className="flex gap-4">
          <Link href={`/users/${userId}/add-post`}>
            <Button className="hover:bg-emerald-900 flex items-center">
              Add Posts
              <Plus />
            </Button>
          </Link>
          <Link href={"/users"}>
            <Button
              variant={"default"}
              className="flex items-center w-[100px] justify-center hover:cursor-pointer"
            >
              Back
            </Button>
          </Link>
        </div>
      </div>
      <div className="p-6">
        {loadingApi && (
          <div className="flex justify-center items-center p-10 gap-2">
            <Spinner />
            <p className="font-medium">Fetching posts from server...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-center">
            <p>{error}</p>
          </div>
        )}

        {/* rendereing posts */}
        <div className="grid gap-6">
          {!loadingApi && posts.length > 0 ? (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          ) : !loadingApi && !error ? (
            <p className="text-center text-gray-400 py-10">
              No posts found for this user.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default UserPostDetails;
