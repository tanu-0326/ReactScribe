import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE, FileInput, Card } from "../";
import appwriteService from "../../appwrite/config";

function PostForm({ post }) {
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const featuredImage = post?.featuredImage;
  const userData = useSelector((state) => state.auth.userData);
  const imageSrc = useSelector(state => state.data.images[featuredImage]) ;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      slug: "",
      content: "",
      status: "active",
    },
  });

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        slug: post.slug,
        content: post.content,
        status: post.status,
      });
    }
  }, [post, reset]);

  const submit = async (data) => {
    if (post) {
      try {
        const image = data.image?.[0]
          ? await appwriteService.uploadImage(data.image[0])
          : null;

        if (image) {
          await appwriteService.deleteImage(post.featuredImage);
        }

        const updatedPost = await appwriteService.updatePost(post.$id, {
          ...data,
          featuredImage: image ? image.$id : post.featuredImage,
        });
        if (updatedPost) {
          navigate(`/post/${updatedPost.$id}`);
        }
      } catch (error) {
        setError(error);
      }
    } else {
      const image = await appwriteService.uploadImage(data.image[0]);

      if (image) {
        data.featuredImage = image.$id;
        const newPost = await appwriteService.createPost({
          ...data,
          userId: userData.$id,
          userName: userData.name,
        });

        if (newPost) {
          navigate(`/post/${newPost.$id}`);
        }
      }
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]/g, "-")
        .replace(/\s+/g, "-");
    }

    return "";
  }, []);



  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [watch, slugTransform, setValue]);

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 "
    >
      <div className="lg:col-span-8 flex flex-col gap-6 ">
        <div className="flex flex-col gap-5 mx-auto md:flex-row md:w-full md:justify-between">
          <div className=" bg-(--color-background) rounded-xl p-2 md:p-5 shadow-sm flex gap-5 justify-center items-center">
            <Input
              label="Title: "
              placeholder="Title"
              {...register("title", { required: true })}
              className="w-full ml-1 text-3xl p-2"
            />
          </div>

          <div className="bg-(--color-background) rounded-xl  p-2 md:p-5 shadow-sm flex gap-4 justify-center items-center">
            <Input
              label="Slug: "
              placeholder="Slug"
              {...register("slug", { required: true })}
              onInput={(e) => {
                setValue("slug", slugTransform(e.currentTarget.value), {
                  shouldValidate: true,
                });
              }}
              className="w-full ml-1 p-2"
            />
          </div>
        </div>

        <div className="bg-(--color-background) w-auto rounded-xl p-5 shadow-sm min-h-[500px]">
          <RTE
            label="Content"
            name="content"
            control={control}
            defaultValue={getValues("content")}
          />
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="sticky top-6 flex flex-col gap-6">
          <div className="bg-(--color-background) rounded-xl p-5 shadow-sm flex flex-col gap-4">
            <FileInput
              label="Upload Image"
              type="file"
              imageSrc={imageSrc}
              accept="image/png, image/jpg, image/jpeg, image/gif"
              {...register("image", { required: !post })}
            />

            <Select
              options={["active", "inactive"]}
              label="Status"
              {...register("status", { required: true })}
            />

            

            <Button
              type="submit"
              className={`mt-4 w-full h-11 rounded-full bg-[#85586F] text-white hover:opacity-90 `}
            >
              {post ? "Update" : "Submit"}
            </Button>

            {
              ["title", "slug", "content", "image"]
              .filter(err => errors[err]?.type === "required")
              .map(err => <span className="text-md mt-3 bg-white text-red-400 w-full p-2  rounded-tr-2xl rounded-b-2xl text-center ">
                {err} is required
              </span>)

            }

            {error && (
              <span className="text-md mt-3  bg-white text-red-400 w-full p-2  rounded-tr-2xl rounded-b-2xl text-center ">
                {error}
              </span>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

export default PostForm;
