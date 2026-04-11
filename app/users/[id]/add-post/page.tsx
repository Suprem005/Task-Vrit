"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { addPost } from "@/redux/post/postSlice";
import { Post } from "@/redux/post/postTypes";
import { postSchema } from "@/validation-schema/PostValidationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { use } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import z from "zod";

type PostFormData = z.infer<typeof postSchema>;

interface ParamsProps {
  params: Promise<{ id: string }>;
}

const AddPostPage = ({ params }: ParamsProps) => {
  const { id } = use(params);
  const router = useRouter();
  const dispatch = useDispatch();

  //   intializing RHF with Zod Resolver.. Trying this combination for 1st time was interesting to learn lol! having fun
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostFormData>({
    defaultValues: {
      title: "",
      body: "",
    },
    resolver: zodResolver(postSchema),
  });

  const onSubmit = (data: PostFormData) => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      title: data.title,
      body: data.body,
      userId: Number(id),
    };

    // update redux store by unshift to put it in index 0
    dispatch(addPost(newPost));

    // update local storage
    const storedData = localStorage.getItem("posts");
    const existingData = storedData ? JSON.parse(storedData) : [];
    localStorage.setItem("posts", JSON.stringify([newPost, ...existingData]));

    // go back to users post lisiting

    router.push(`/users/${id}`);
  };
  return (
    <div className="flex flex-col p-2">
      <div className="mb-10">
        <h1 className="text-3xl text-emerald-800 font-bold tracking-tight">
          Create New Post
        </h1>
        <p className="mt-2 italic">
          By User <span className="font-bold text-red-500 italic ">{id}</span>
        </p>
      </div>
      <div className="flex flex-col w-[400px] border p-4 rounded-2xl shadow-sm hover:shadow-lg  ">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* title */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Post Title</label>
            <Input
              {...register("title")}
              className={errors.title ? "border-red-500 " : ""}
            />
            {errors.title && (
              <span className="text-red-500 text-xs font-sans font-medium italic">
                {errors.title.message}
              </span>
            )}
          </div>
          {/* body field */}
          <div>
            <label className="text-sm font-semibold">Content</label>
            <Textarea
              {...register("body")}
              className={errors.body ? "border-red-500 " : ""}
              rows={6}
            />
            {errors.body && (
              <span className="text-red-500 text-xs font-medium font-sans italic">
                {errors.body.message}
              </span>
            )}
          </div>
          {/* buttons */}
          <div className="flex items-center gap-4 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-emerald-600 hover:bg-emerald-700 w-32 font-bold"
            >
              {isSubmitting ? "Publishing..." : "Publish Post"}
            </Button>

            <Button
              type="button"
              variant="destructive"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPostPage;
