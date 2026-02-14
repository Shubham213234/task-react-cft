import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchPosts = 
createAsyncThunk('posts/fetchPosts',
async () => {
const [response] = await Promise.all
([axios.get('https://jsonplaceholder.typicode.com/posts'), 
new Promise(resolve => setTimeout(resolve, 5000))]);
return response.data;
});

const initialState =
{
    posts:[],
    loading: true,
    currentPage: 1,
    postsPerPage: 6,
    error: null
};

    const postsSlice = createSlice({
        name: 'posts',
        initialState,
        reducers: {
        removePost:(state, action)=>{
            state.posts = state.posts.filter(post => post.id !== action.payload);
        },
        setpPage:(state,action)=>{
                state.currentPage = action.payload;
            },
        nextPage:(state)=>{
            const totalPages = Math.ceil(state.posts.length/state.postsPerPage);
            if(state.currentPage < totalPages){
                state.currentPage += 1;
            }
        },
            
        prevPage:(state)=>{
                        if(state.currentPage>1){
                            state.currentPage -= 1;
                        }
                    }
                    },
                    extraReducers:(builder)=>{
                        builder.addCase(fetchPosts.pending, (state)=>{
                            state.loading = true;
                        })
                        .addCase(fetchPosts.fulfilled, (state, action)=>{
                            state.loading = false;
                            state.posts = action.payload;}
                        )
                            .addCase(fetchPosts.rejected, (state,action)=>{
                                state.loading=false;
                                state.error = action.error.message;
                            });
                        },
                    }
                    );
export const { removePost, setPage, nextPage, prevPage} = postsSlice.actions;

export  const selectAllPosts = (state)=> state.posts.posts;
export const selectLoading = (state) => state.posts.loading;
export const selectCurrentPage = (state) => state.posts.currentPage;
export const selectPostsPerPage = (state) => state.posts.postsPerPage;  

export const selectCurrentPost = (state) => {
    const {posts, currentPage, postsPerPage} = state.posts;
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    return posts.slice(indexOfFirstPost, indexOfLastPost);
};
export const selectTotalPages = (state) => {
    const {posts, postsPerPage} = state.posts;
    return Math.ceil(posts.length / postsPerPage);
};
export default postsSlice.reducer;


