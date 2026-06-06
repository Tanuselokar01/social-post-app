import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Divider } from '@mui/material';
import { commentOnPost } from '../api';

const CommentSection = ({ postId, comments, onUpdate }) => {
  const [newComment, setNewComment] = useState('');
  const [localComments, setLocalComments] = useState(comments);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      const { data } = await commentOnPost(postId, newComment);
      setLocalComments(data.comments);
      onUpdate({ comments: data.comments });
      setNewComment('');
    } catch (err) { console.error(err); }
  };

  return (
    <Box mt={2}>
      <Divider />
      <Box display="flex" gap={1} mt={1}>
        <TextField fullWidth size="small" placeholder="Write a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} />
        <Button variant="contained" onClick={handleAddComment}>Post</Button>
      </Box>
      <Box mt={1}>
        {localComments.map((c, idx) => (
          <Box key={idx} mb={1} p={1} bgcolor="#f9f9f9" borderRadius={1}>
            <Typography variant="subtitle2" fontWeight="bold">{c.username}</Typography>
            <Typography variant="body2">{c.text}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CommentSection;