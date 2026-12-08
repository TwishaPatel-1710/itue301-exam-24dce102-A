const jwt = require('jsonwebtoken')

function authGuard(req, res, next) {
  const authorization = req.headers.authorization || ''
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice(7).trim()
    : ''

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authorization token required',
    })
  }

  let payload

  try {
    payload = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }

  if (!payload || typeof payload !== 'object' || !payload.id || !payload.role) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }

  req.user = {
    id: payload.id,
    role: payload.role,
  }

  return next()
}

module.exports = authGuard