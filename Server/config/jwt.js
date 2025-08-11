import jwt from 'jsonwebtoken';
const secret = process.env.JWT_SECRET || 'secret';

export const generateToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '1d' });

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
};
