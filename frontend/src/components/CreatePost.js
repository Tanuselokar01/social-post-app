import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { createPost } from '../api';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    } else setError('Please select an image');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text && !image) return setError('Add text or an image');
    const formData = new FormData();
    formData.append('text', text);
    if (image) formData.append('image', image);
    try {
      await createPost(formData);
      navigate('/');
    } catch (err) { setError('Failed to create post'); }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
        <Typography variant="h5" gutterBottom>Create a Post</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit}>
          <TextField fullWidth multiline rows={3} label="What's on your mind?" value={text} onChange={(e) => setText(e.target.value)} margin="normal" />
          <Button variant="contained" component="label" sx={{ mt: 1 }}>Upload Image<input type="file" hidden accept="image/*" onChange={handleImageChange} /></Button>
          {preview && <Box mt={2}><img src={preview} alt="Preview" style={{ maxHeight: 200, borderRadius: 8 }} /></Box>}
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3 }}>Post</Button>
        </form>
      </Paper>
    </Container>
  );
};

export default CreatePost;