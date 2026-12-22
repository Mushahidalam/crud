const validateUser = (req, res, next) => {

  // 🔒 SAFETY CHECK (MOST IMPORTANT)
  if (!req.body) {
    return res.status(400).json({
      success: false,
      message: "Request body missing (use form-data)"
    });
  }

  const name = req.body.name;
  const email = req.body.email;
  const phone = req.body.phone;

  // NAME
  if (!name || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Name is required"
    });
  }

  // EMAIL
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Valid email is required"
    });
  }

  // PHONE
  const phoneRegex = /^[0-9]{10}$/;
  if (!phone || !phoneRegex.test(phone)) {
    return res.status(400).json({
      success: false,
      message: "Phone must be 10 digits"
    });
  }

  next();
};

module.exports = validateUser;
