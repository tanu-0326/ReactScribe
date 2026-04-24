import React,{useEffect} from 'react'
import appwriteService from '../../appwrite/config'
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setImages } from '../../store/postSlice';

function Card({post}
) {
    const {$id, title, featuredImage, status, userName} = post;
   const dispatch = useDispatch();
    const cachedUrl = useSelector(
        state => state.data.images[featuredImage]
    );
    const url = cachedUrl || appwriteService.previewImage(featuredImage);
    useEffect(() => {
        if (!cachedUrl) {
            dispatch(
                setImages({
                    id: featuredImage,
                    url: url
                })
            );
        }
    }, [cachedUrl, featuredImage, dispatch]);

    return (
            <Link to={`/post/${$id}`}>
            <div className={`${status==="active" ?'bg-(--color-background)': 'border-2 border-(--color-primary)'} p-4 hover:-translate-y-1 transition duration-300 rounded-lg shadow shadow-black/10 w-80 h-80 flex flex-col`}>
            <img className="rounded-md h-50 w-full object-cover"
             src={url}
              alt={title} />
            <h3 className="text-xl font-semibold mt-4 line-clamp-2 h-20 flex  items-center"> {title.length > 50 ? title.slice(0, 50) + "..." : title}</h3>
            <h2>{userName}</h2>
            </div>
        </Link>


    );
}

export default Card
