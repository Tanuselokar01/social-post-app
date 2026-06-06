import React, { useEffect, useState } from 'react';
import { Container, CircularProgress, Button, Box, Typography } from '@mui/material';
import { fetchPosts } from '../api';
import PostCard from './PostCard';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = async (pageNum) => {
    try {
      const { data } = await fetchPosts(pageNum);
      if (pageNum === 1) setPosts(data.posts);
      else setPosts(prev => [...prev, ...data.posts]);
      setHasMore(pageNum < data.pages);
      setLoading(false);
    } catch (err) { setLoading(false); }
  };

  useEffect(() => { loadPosts(1); }, []);

  const updatePost = (updatedPost) => {
    setPosts(prevPosts => prevPosts.map(p => p._id === updatedPost._id ? { ...p, ...updatedPost } : p));
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadPosts(nextPage);
  };

  if (loading) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;

  return (
    <Container maxWidth="md" sx={{ mt: 2 }}>
      {posts.map(post => <PostCard key={post._id} post={post} onUpdate={updatePost} />)}
      {hasMore && (
        <Box display="flex" justifyContent="center" my={2}>
          <Button variant="outlined" onClick={loadMore}>Load More</Button>
        </Box>
      )}
      {!hasMore && posts.length > 0 && <Typography align="center" color="textSecondary">No more posts</Typography>}
    </Container>
  );
};

export default Feed;