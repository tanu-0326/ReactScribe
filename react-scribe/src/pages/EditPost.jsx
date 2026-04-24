import React, {useEffect, useState} from 'react'
import {Container, PostForm} from '../components'
import appwriteService from '../appwrite/config'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setPosts } from '../store/postSlice'

function EditPost() {

    const navigate = useNavigate()
    const {slug} = useParams()
    const postData = useSelector(state => state.data.posts[slug])
    const [post, setPost] = useState(postData)
    const dispatch = useDispatch();

    useEffect(() => {

        if(!slug){
              navigate('/')
            }

        if(!postData) {
            appwriteService.getPost(slug).then((data) =>{
                if(data){
                    const post = JSON.parse(JSON.stringify(data))
                    setPost(post)
                    dispatch(setPosts([post]))
                }
            })
        }

    } , [slug, navigate,postData,dispatch])

    return post ? 
            <Container>
                <PostForm post={post} />
            </Container>
    : null
}

export default EditPost
