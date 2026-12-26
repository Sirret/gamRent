// auth database logic used by the auth controller
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// makes an error with a status code for the controller to send
const makeError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// each login token works for 14 days, then the user logs in again
const makeToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '14d' });
};

// user details without the password
const publicUser = (user) => {
  return { _id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role };
};

const register = async (body) => {
  const { name, email, password, phone, role } = body;

  // people can only sign up as renter or landlord
  if (role && role !== 'renter' && role !== 'landlord') {
    throw makeError(400, 'Role must be renter or landlord');
  }

  const existing = await User.findOne({ email: (email || '').toLowerCase().trim() });
  if (existing) {
    throw makeError(409, 'Email already used');
  }

  const user = await User.create({ name, email, password, phone, role });
  return { token: makeToken(user), user: publicUser(user) };
};

const login = async (body) => {
  const { email, password } = body;

  if (!email || !password) {
    throw makeError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user) {
    throw makeError(401, 'Invalid email or password');
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw makeError(401, 'Invalid email or password');
  }

  return { token: makeToken(user), user: publicUser(user) };
};

module.exports = { register, login, publicUser };
