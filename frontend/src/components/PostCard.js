import React, { useState } from 'react';
import { Card, CardContent, Typography, Box, IconButton, Avatar, CardMedia } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CommentIcon from '@mui/icons-material/Comment';
import CommentSection from './CommentSection';
import { likePost } from '../api';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post, onUpdate }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [likes, setLikes] = useState(post.likes || []);
  const likedByUser = user && likes.includes(user.name);

  const handleLike = async () => {
    try {
      const { data } = await likePost(post._id);
      setLikes(data.likes);
      onUpdate({ ...post, likes: data.likes });
    } catch (err) { console.error(err); }
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 3 }}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar sx={{ bgcolor: '#1976d2', mr: 2 }}>{post.username[0]}</Avatar>
          <Typography variant="subtitle1" fontWeight="bold">{post.username}</Typography>
        </Box>
        {post.text && <Typography variant="body1" mb={2}>{post.text}</Typography>}
        {post.image && (
          <CardMedia component="img" image={post.image} alt="post" sx={{ maxHeight: 400, objectFit: 'contain', mb: 2, borderRadius: 2 }} />
        )}
        <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
          <Box display="flex" alignItems="center">
            <IconButton onClick={handleLike} color={likedByUser ? 'error' : 'default'}>
              {likedByUser ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
            <Typography variant="body2" color="text.secondary">{likes.length} likes</Typography>
            <IconButton onClick={() => setShowComments(!showComments)} sx={{ ml: 1 }}>
              <CommentIcon />
            </IconButton>
            <Typography variant="body2" color="text.secondary">{post.comments?.length || 0} comments</Typography>
          </Box>
        </Box>
        {showComments && (
          <CommentSection postId={post._id} comments={post.comments || []} onUpdate={onUpdate} />
        )}
      </CardContent>
    </Card>
  );
};

export default PostCard;