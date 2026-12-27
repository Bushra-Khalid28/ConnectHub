const express = require('express');
const router = express.Router();

const Post = require('../models/Post');
const jwt = require('jsonwebtoken');

// Authentication Middleware
const protect = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                message: 'Please login first'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = decoded.id;
        next();

    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

// CREATE POST
router.post('/', protect, async (req, res) => {
    try {
        const { content, image } = req.body;

        if (!content && !image) {
            return res.status(400).json({
                message: 'Post cannot be empty'
            });
        }

        const User = require('../models/User');
        const user = await User.findById(req.userId);

        const post = await Post.create({
            user: user._id,
            username: user.username,
            content,
            image
        });

        res.status(201).json(post);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ALL POSTS
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });

        res.json(posts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// LIKE / UNLIKE POST
router.put('/:id/like', protect, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const alreadyLiked = post.likes.includes(req.userId);

        if (alreadyLiked) {
            post.likes.pull(req.userId);
        } else {
            post.likes.push(req.userId);
        }

        await post.save();

        res.json(post);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ADD COMMENT
router.post('/:id/comment', protect, async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                message: 'Comment cannot be empty'
            });
        }

        const User = require('../models/User');
        const user = await User.findById(req.userId);

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        post.comments.push({
            user: user._id,
            username: user.username,
            text
        });

        await post.save();

        res.json(post);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;