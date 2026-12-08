const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Customer = require('../models/Customer')

async function register(req, res) {
  const body = req.body || {}
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string'
    ? body.email.trim().toLowerCase()
    : ''

  if (!name || !email || typeof body.password !== 'string' || !body.password) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and password are required',
    })
  }

  try {
    const existingCustomer = await Customer.findOne({ email })

    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      })
    }

    const password = await bcrypt.hash(body.password, 10)
    const customer = await Customer.create({
      name,
      email,
      password,
      role: 'customer',
    })

    return res.status(201).json({
      success: true,
      message: 'Customer registered successfully',
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        role: customer.role,
      },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      })
    }

    console.error('Customer registration failed:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to register customer',
    })
  }
}

async function login(req, res) {
  const body = req.body || {}
  const email = typeof body.email === 'string'
    ? body.email.trim().toLowerCase()
    : ''

  if (!email || typeof body.password !== 'string' || !body.password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required',
    })
  }

  try {
    const customer = await Customer.findOne({ email }).select('+password')

    if (!customer || !(await bcrypt.compare(body.password, customer.password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    const token = jwt.sign(
      { id: customer._id.toString(), role: customer.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
    )

    return res.status(200).json({
      success: true,
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        role: customer.role,
      },
    })
  } catch (error) {
    console.error('Customer login failed:', error)
    return res.status(500).json({ success: false, message: 'Unable to log in' })
  }
}

module.exports = { register, login }