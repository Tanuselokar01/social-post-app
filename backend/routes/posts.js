const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../upload');
const Post = require('../models/Post');
const User = require('../models/User');

// Create post (text / image / both)
router.post('/', [auth, upload.single('image')], async (req, res) => {
  try {
    const { text } = req.body;
    let image = null;
    if (req.file) {
      const base64 = req.file.buffer.toString('base64');
      image = `data:${req.file.mimetype};base64,${base64}`;
    }
    if (!text && !image) return res.status(400).json({ msg: 'Text or image required' });
    const user = await User.findById(req.user.id);
    const newPost = new Post({
      user: req.user.id,
      username: user.name,
      text: text || '',
      image,
      likes: [],
      comments: []
    });
    await newPost.save();
    res.json(newPost);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get public feed with pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
    const total = await Post.countDocuments();
    res.json({ posts, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Like / Unlike a post
router.post('/:postId/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    const username = req.user.name;
    const index = post.likes.indexOf(username);
    if (index === -1) post.likes.push(username);
    else post.likes.splice(index, 1);
    await post.save();
    res.json({ likes: post.likes, likesCount: post.likes.length });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Add comment
router.post('/:postId/comment', auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ msg: 'Comment text required' });
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    const newComment = {
      username: req.user.name,
      text,
      createdAt: new Date()
    };
    post.comments.push(newComment);
    await post.save();
    res.json({ comments: post.comments, commentsCount: post.comments.length });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;