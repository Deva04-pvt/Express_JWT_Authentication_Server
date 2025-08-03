const jwt = require("jsonwebtoken")

const isAuthenticated = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(" ")[1]
    
    if (!token){
        res.status(401).json({
          success: false,
          message: `Could not validate auth token. Please try again.`,
        });
    }

    const userInfo = jwt.verify(token, process.env.JWT_SECRET)
    req.userInfo = userInfo
    next();

  } catch (err) {
    res.status(500).json({
      success: false,
      message: `Error Occured: ${err}`,
    });
  }
};

const isAuthorized = (req, res, next) => {
    try{
        const {roles} = req.body
        if (!(roles.includes(req.userInfo.role))){
            return res.status(400).json({
                success: false,
                message: "User unauthorized to access this resource."
            })
        }
        next()

    }catch(err){
         res.status(500).json({
           success: false,
           message: `Error Occured: ${err}`,
         });
    }

}

module.exports = {
  isAuthenticated,
  isAuthorized
};
