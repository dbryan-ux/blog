export const authorizeAdmin = (req, res, next)=> {
    if(req.user){
        return res.status(401).json({
            success: false,
            message: "Authorization required. Please log in.",
        });
    }

    if(req.user.role !== "admin"){
        return res.status(403).json({
            success:false,
            message: " Access denied. Admin Priveledges required.",
        });
    }
    next();
}
