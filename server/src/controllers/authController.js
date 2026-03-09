import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const tokenFor = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });

export const signup = async (req, res) => {
  const { username, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const avatar = `https://api.dicebear.com/7.x/thumbs/svg?seed=${username}`;
  const user = await User.create({ username, email, password: hashed, avatar });
  res.json({ token: tokenFor(user._id), user: { username: user.username, avatar, guest: false } });
};

export const login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ token: tokenFor(user._id), user: { username: user.username, avatar: user.avatar, guest: false } });
};
