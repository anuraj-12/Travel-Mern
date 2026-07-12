export const validate =  (schema )=> async (req , res, next) =>{
  try {
    const bodyParse = await schema.parseAsync(req.body)
    req.body = bodyParse;
    next()
  } catch (err) {
    const status = 500
    const message = err.issues[0].message;
    const extraMessage = 'Please Fill data proparely'
    const error = {
      status,
      message,
      extraMessage
    };
    next(error)
  }
}