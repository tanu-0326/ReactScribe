import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useDispatch, useSelector } from "react-redux";
import { deleteUserPost } from "../store/postSlice";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor =
        post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (!slug) {
            navigate("/");
            return;
        }

        appwriteService.getPost(slug).then((post) => {
            if (post) setPost(post);
            else navigate("/");
        });
    }, [slug, navigate]);

    const deletePost = async () => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;

        const status = await appwriteService.deletePost(post.$id);

        if (status) {
            await appwriteService.deleteImage(post.featuredImage);
            dispatch(deleteUserPost(post.$id))
            navigate("/");
        }
    };

    return ( post ?
        <div className="md:py-4 py-0 bg-transparent min-h-auto px-9">
                <div className="lg:flex lg:flex-row-reverse lg:justify-around lg:gap-10 lg:items-start">
                    <div className="relative w-full lg:w-1/3 mb-8 overflow-hidden rounded-xl md:rounded-2xl shadow-lg bg-white ">
                    <img
                        src={appwriteService.previewImage(post.featuredImage)}
                        alt={post.title}
                        className="w-full max-h-[420px] object-cover"
                    />

                    {isAuthor && (
                        <div className="absolute top-4 right-4 flex gap-2">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow">
                                    Edit
                                </Button>
                            </Link>

                            <Button
                                onClick={deletePost}
                                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow"
                            >
                                Delete
                            </Button>
                        </div>
                    )}
                </div>

                <div className="lg:w-2/3 lg:bg-white lg:p-7 lg:overflow-hidden lg:rounded-2xl lg:shadow-lg lg:min-h-full">
                    <div className="mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                        {post.title}
                    </h1>

                    {<div className="mt-2 text-md text-slate-500">
                       {post.userName}
                    </div>}
                    
                    </div>

                <div className="prose prose-slate max-w-none bg-white p-6 md:p-8 rounded-xl shadow-sm border">
                    {parse(post.content)}
                </div>
                </div>
                </div>
            
        </div>

        : null
    );
}