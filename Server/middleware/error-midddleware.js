export const errorMIddleware = (err , req, res , next) =>{

  const status = err.status || 500;
  const message = err.message || 'BACKEND ERROR';
  const extraMessage = err.extraMessage || 'ERROR FROM BACKEND'

  return res.status(status).json({
    message,
    extraMessage,
  });
  next()
}