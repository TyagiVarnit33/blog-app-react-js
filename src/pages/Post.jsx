<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../Components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.authorId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage || post.featuredimage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-12 lg:py-16">
            <Container>
                <div className="max-w-5xl mx-auto">
                    <div className="w-full flex justify-center mb-8 relative rounded-3xl p-4 backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage || post.featuredimage)}
                            alt={post.title}
                            className="rounded-2xl w-full max-h-[60vh] object-cover"
                        />

                        {isAuthor && (
                            <div className="absolute right-6 top-6 z-20 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-emerald-500 hover:bg-emerald-600 transition-colors" className="shadow-lg">
                                        Edit Post
                                    </Button>
                                </Link>
                                <Button bgColor="bg-red-500 hover:bg-red-600 transition-colors" onClick={deletePost} className="shadow-lg">
                                    Delete
                                </Button>
                            </div>
                        )}
                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20 w-3/4">
                             <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg leading-tight">{post.title}</h1>
                        </div>
                    </div>
                   
                    <div className="max-w-4xl mx-auto backdrop-blur-md bg-slate-800/40 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
                        <div className="browser-css text-lg md:text-xl text-slate-300 leading-relaxed prose prose-invert max-w-none">
                            {parse(post.content)}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
=======
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../Components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.authorId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage || post.featuredimage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-12 lg:py-16">
            <Container>
                <div className="max-w-5xl mx-auto">
                    <div className="w-full flex justify-center mb-8 relative rounded-3xl p-4 backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage || post.featuredimage)}
                            alt={post.title}
                            className="rounded-2xl w-full max-h-[60vh] object-cover"
                        />

                        {isAuthor && (
                            <div className="absolute right-6 top-6 z-20 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-emerald-500 hover:bg-emerald-600 transition-colors" className="shadow-lg">
                                        Edit Post
                                    </Button>
                                </Link>
                                <Button bgColor="bg-red-500 hover:bg-red-600 transition-colors" onClick={deletePost} className="shadow-lg">
                                    Delete
                                </Button>
                            </div>
                        )}
                        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20 w-3/4">
                             <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg leading-tight">{post.title}</h1>
                        </div>
                    </div>
                   
                    <div className="max-w-4xl mx-auto backdrop-blur-md bg-slate-800/40 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
                        <div className="browser-css text-lg md:text-xl text-slate-300 leading-relaxed prose prose-invert max-w-none">
                            {parse(post.content)}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
}