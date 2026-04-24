import { Query } from 'appwrite'
import React, {useState, useEffect, useRef, memo} from 'react'
import { Card, Button, SkeletonCard } from '../../components'
import { useSelector, useDispatch } from 'react-redux'
import Store from '../../store/store'
import {setPosts, setUserPosts} from '../../store/postSlice'
import { Link, useLocation } from 'react-router-dom'
import appwriteService from '../../appwrite/config'


const InfiniteScroll = memo(({id=""}) => {
    const authStatus = useSelector(state => state.auth.status)
    const postsData = Object.values(useSelector((state) => state.data.posts))
    const userPosts = Object.values(useSelector((state) => state.data.userPosts))
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const [lastId, setLastId] = useState(null)
    const loaderRef = useRef(null)
    const location = useLocation()
    const mypost = authStatus && location.pathname == "/my-posts" ? true : false;

    const fetchData = async() => {
        if(!hasMore || loading) return

        setLoading(true);

        const queries = id === "" 
            ? [
                Query.equal("status", "active"),
                Query.orderDesc("$createdAt"),
                Query.limit(10),
              ] 
            : [
                Query.equal("userId", id),
                Query.orderDesc("$createdAt"),
                Query.limit(10),
              ]
        
        if(lastId) 
            queries.push(Query.cursorAfter(lastId))

        try{
            const data = await appwriteService.getPosts(queries);
            const length = data.rows.length;
            
                if(length> 0){
                    setLastId(data.rows[length - 1].$id)

                    if(mypost){
                        dispatch(setUserPosts(data.rows))
                    }
                    else{
                        dispatch(setPosts(data.rows))
                    }
                }
                if(length < 10){
                    setHasMore(false);
                }
          } catch(error){
                console.error(error)
          } finally{
            setLoading(false);
          }
    }

    useEffect(() => {

        if(!loaderRef.current) return

        const observer = new IntersectionObserver(entries => {
            if(entries[0].isIntersecting && !loading && hasMore){
                fetchData()
            }
        },{
            rootMargin : "0px 0px 0px 0px",
        });

        observer.observe(loaderRef.current);

        return () => {observer.disconnect()}

    },[hasMore, loading])


    return (
        <div className="flex flex-col gap-8 justify-center items-center">
                <div  className="flex flex-wrap items-center justify-center gap-8 pt-12">
                    { !mypost && postsData.map(post => (
                    <div key={post.$id}>
                        <Card post = {post} />
                    </div>
                ))}
                    {mypost && userPosts.map(post => (
                    <div key={post.$id}>
                        <Card post = {post} />
                    </div>
                ))}
                </div>
                <div ref={loaderRef}>
                    {hasMore 
                        ? <SkeletonCard /> 
                        : <Link to={authStatus ? '/add-posts' : '/login'}>
                            <Button className="bg-[#85586F] hover:bg-indigo-600 text-white px-4 py-2 rounded-lg shadow ">
                                {authStatus ? "Add Post" : "Sign In"}
                            </Button>
                          </Link> 
                    }
                </div>
            </div>
    )
})

export default InfiniteScroll;