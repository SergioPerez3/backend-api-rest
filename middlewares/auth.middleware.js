import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
      const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({error:"No token provided"});
    }

    if(!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({error:"Invalid token format"});
    }


    
    // const array = authHeader.split(" ");
    // const [portador, token] = array;

    const token = authHeader.split(" ")[1];
    
        // console.log(token);


    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
        // console.log(decoded);
    
    req.user = decoded;


    next();
  } catch (error) {
    res.status(401).json({error:"Invalid Token"})
  }
};  