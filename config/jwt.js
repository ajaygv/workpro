import jwt from 'jsonwebtoken';

const secret = 'your_jwt_secret'; // use process.env.JWT_SECRET in real project

export const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '1d' });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
};
