<<<<<<< HEAD
import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE } from "../index";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.slug || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    if (post) {
      const file = data.image[0]
        ? await appwriteService.uploadfile(data.image[0])
        : null;

      if (file) {
        appwriteService.deleteFile(post.featuredImage);
      }

      const dbpost = await appwriteService.updatePost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : undefined,
      });
      if (dbpost) {
        navigate(`/post/${dbpost.$id}`);
      }
    } else {
      const file = await appwriteService.uploadfile(data.image[0]);

      if (file) {
        const fileId = file.$id;
        data.featuredImage = fileId;
        const dbPost = await appwriteService.createPost({
          ...data,
          userId: userData.$id,
        });
        if (dbPost) {
          navigate(`/post/${dbPost.$id}`);
        }
      }
    }
  };


  const slugTransform = useCallback((value) => {
    if(value && typeof value === 'string')
        return value 
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-")

    return ''
    
  } , [])

  useEffect(() => {
        const subscription = watch((value , {name} ) => {
            if(name === 'title'){
                setValue('slug' , slugTransform(value.title,{shouldValidate: true}))
            }
        })
        return () =>{
            subscription.unsubscribe()
        }
  } , [watch , slugTransform , setValue])

   return (
     <form onSubmit={handleSubmit(submit)} className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-2/3 flex flex-col gap-5">
                <Input
                    label="Title"
                    placeholder="Enter an engaging title"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug"
                    placeholder="generated-slug-will-appear-here"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <div className="mt-2 flex-grow flex flex-col">
                    <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
                </div>
            </div>
            
            <div className="w-full md:w-1/3 flex flex-col gap-5 backdrop-blur-md bg-white/5 border border-white/10 p-5 rounded-2xl h-fit">
                <div>
                   <Input
                       label="Featured Image"
                       type="file"
                       className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-500 file:text-white hover:file:bg-purple-600 transition-all cursor-pointer"
                       accept="image/png, image/jpg, image/jpeg, image/gif"
                       {...register("image", { required: !post })}
                   />
                </div>
                {post && (
                    <div className="w-full relative group overflow-hidden rounded-xl">
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                            <span className="text-white text-sm font-medium">Current Cover</span>
                        </div>
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-xl w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                )}
                <Select
                    options={["draft", "review", "published", "archived"]}
                    label="Status"
                    {...register("status", { required: true })}
                />
                
                <div className="mt-4 pt-4 border-t border-white/10">
                    <Button 
                        type="submit" 
                        bgColor={post ? "bg-emerald-500 hover:bg-emerald-600" : "bg-gradient-to-r from-purple-600 to-indigo-600"} 
                        className="w-full py-3 text-lg font-bold shadow-lg mt-2"
                    >
                        {post ? "Update Post" : "Publish Post"}
                    </Button>
                </div>
            </div>
        </form>
  )
}

export default PostForm;
=======
import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE } from "../index";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.slug || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    if (post) {
      const file = data.image[0]
        ? await appwriteService.uploadfile(data.image[0])
        : null;

      if (file) {
        appwriteService.deleteFile(post.featuredImage);
      }

      const dbpost = await appwriteService.updatePost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : undefined,
      });
      if (dbpost) {
        navigate(`/post/${dbpost.$id}`);
      }
    } else {
      const file = await appwriteService.uploadfile(data.image[0]);

      if (file) {
        const fileId = file.$id;
        data.featuredImage = fileId;
        const dbPost = await appwriteService.createPost({
          ...data,
          userId: userData.$id,
        });
        if (dbPost) {
          navigate(`/post/${dbPost.$id}`);
        }
      }
    }
  };


  const slugTransform = useCallback((value) => {
    if(value && typeof value === 'string')
        return value 
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-")

    return ''
    
  } , [])

  useEffect(() => {
        const subscription = watch((value , {name} ) => {
            if(name === 'title'){
                setValue('slug' , slugTransform(value.title,{shouldValidate: true}))
            }
        })
        return () =>{
            subscription.unsubscribe()
        }
  } , [watch , slugTransform , setValue])

   return (
     <form onSubmit={handleSubmit(submit)} className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-2/3 flex flex-col gap-5">
                <Input
                    label="Title"
                    placeholder="Enter an engaging title"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug"
                    placeholder="generated-slug-will-appear-here"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <div className="mt-2 flex-grow flex flex-col">
                    <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
                </div>
            </div>
            
            <div className="w-full md:w-1/3 flex flex-col gap-5 backdrop-blur-md bg-white/5 border border-white/10 p-5 rounded-2xl h-fit">
                <div>
                   <Input
                       label="Featured Image"
                       type="file"
                       className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-500 file:text-white hover:file:bg-purple-600 transition-all cursor-pointer"
                       accept="image/png, image/jpg, image/jpeg, image/gif"
                       {...register("image", { required: !post })}
                   />
                </div>
                {post && (
                    <div className="w-full relative group overflow-hidden rounded-xl">
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                            <span className="text-white text-sm font-medium">Current Cover</span>
                        </div>
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-xl w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                )}
                <Select
                    options={["draft", "review", "published", "archived"]}
                    label="Status"
                    {...register("status", { required: true })}
                />
                
                <div className="mt-4 pt-4 border-t border-white/10">
                    <Button 
                        type="submit" 
                        bgColor={post ? "bg-emerald-500 hover:bg-emerald-600" : "bg-gradient-to-r from-purple-600 to-indigo-600"} 
                        className="w-full py-3 text-lg font-bold shadow-lg mt-2"
                    >
                        {post ? "Update Post" : "Publish Post"}
                    </Button>
                </div>
            </div>
        </form>
  )
}

export default PostForm;
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
