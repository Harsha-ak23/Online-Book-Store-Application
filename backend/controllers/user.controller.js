import User from "../models/user.model.js";

export const getUserController = async (req, res) => {
  try {
    const userId = req.user.authClaims[0].id;

    const userDetails = await User.findById(userId).select({ password: 0 });
    if (!userDetails) {
      return res
        .status(404)
        .json({ success: false, message: "User Not Found" });
    }
    res.status(200).json({
      success: true,
      success: "User Details found successfully",
      userDetails,
    });
  } catch (error) {
    console.log("Server Error in Get User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const updateUserController = async (req, res) => {
  try {
    const userId = req.user.authClaims[0].id;
    const { username, address, phone, avatar } = req.body;
    const newUserDetails = await User.findByIdAndUpdate(
      userId,
      { username, address, phone, avatar },
      { new: true, runValidators: true }
    );
    if (!newUserDetails) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "User Updated successfully" });
  } catch (error) {
    console.log("Server Error in Update User Controller : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const deleteUserController = async (req, res) => {
  try {
  } catch (error) {
    console.log("Server Error in Delete User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const logOutController = async (req, res) => {
  try {
  } catch (error) {
    console.log("Server Error in Logout User API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
