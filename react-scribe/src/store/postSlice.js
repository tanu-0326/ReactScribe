import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    posts : {},
    images : {},
    userPosts : {},
};

const postSlice = createSlice({
    name :'postSlice',
    initialState : initialState,
    reducers : {
        setPosts : (state, action) => {
            const rows = action.payload;
            rows.forEach(row => {
                state.posts[row.$id] = row
                state.images[row.featuredImage] = null
            })
        }, 

        setImages : (state, action) => {
           const {id, url} = action.payload;
           state.images[id] = url
        },

        setUserPosts : (state, action) => {
            const rows = action.payload;
            rows.forEach(row => {
                state.userPosts[row.$id] = row
                state.images[row.featuredImage] = null
            })
        },

        deleteUserPost : (state, action) => {
           const post = state.userPosts[action.payload]
           if(post){
            delete state.images[post.featuredImage]
           }
           delete state.userPosts[action.payload]
        },
        

        resetData : (state) => {
            state.posts = {};
            state.images = {};
            state.userPosts = {};
        }
    }
});

export const {setPosts, setImages,setUserPosts, deleteUserPost, resetData} = postSlice.actions
export default postSlice.reducer;