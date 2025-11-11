import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader) {
      console.log("No Authorization header sent");
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    const token = authHeader.replace("Bearer ", "");
    console.log("Token received:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
    console.log("Decoded user:", decoded);

    req.user = decoded; // req.user.id and req.user.email will be available
    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    res.status(401).json({ message: "Token is not valid" });
  }
};

export default auth;
