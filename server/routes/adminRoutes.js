const express = require("express");
const router = express.Router();
const passport = require("passport");

const {
  adminLogin,
  addFaculty,
  addStudent,
  addSubject,
  addAdmin,
  getAllFaculty,
  getAllStudents,
  getAllSubjects,
  getFaculty,
  getStudents,
  getSubjects,
  seedDemo,
  adminUpdatePassword,
} = require("../controllers/adminController");

router.post("/login", adminLogin);
router.post("/addAdmin", (req,res,next)=>{ const auth=req.headers.authorization; if(!auth) return addAdmin(req,res,next); passport.authenticate("jwt",{session:false})(req,res,()=>addAdmin(req,res,next)); });
router.post("/register", addAdmin);
router.post("/demo", seedDemo);
router.post("/updatePassword", passport.authenticate("jwt",{session:false}), adminUpdatePassword);
router.post(
  "/addFaculty",
  passport.authenticate("jwt", { session: false }),
  addFaculty
);
router.post(
  "/addStudent",
  passport.authenticate("jwt", { session: false }),
  addStudent
);
router.post(
  "/addSubject",
  passport.authenticate("jwt", { session: false }),
  addSubject
);
router.post(
  "/getAllFaculty",
  passport.authenticate("jwt", { session: false }),
  getAllFaculty
);
router.post(
  "/getAllStudent",
  passport.authenticate("jwt", { session: false }),
  getAllStudents
);
router.post(
  "/getAllSubject",
  passport.authenticate("jwt", { session: false }),
  getAllSubjects
);
router.post(
  "/getFaculties",
  passport.authenticate("jwt", { session: false }),
  getFaculty
);
router.post(
  "/getStudents",
  passport.authenticate("jwt", { session: false }),
  getStudents
);
router.post(
  "/getSubjects",
  passport.authenticate("jwt", { session: false }),
  getSubjects
);

module.exports = router;
