export const notFound = (req, res) => {
  res.status(404).json({ error: 'Not found' })
}

export const errorHandler = (err, req, res, next) => {
  console.error(err)
  const status = err.status || 500
  res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message })
}
