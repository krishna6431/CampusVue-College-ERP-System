const bcrypt = require("bcryptjs");
const gravatar = require("gravatar");
const jwt = require("jsonwebtoken");

//Validation
const validateAdminRegisterInput = require("../validation/adminRegister");
const validateFacultyRegisterInput = require("../validation/facultyRegister");
const validateStudentRegisterInput = require("../validation/studentRegister");
const validateAdminLoginInput = require("../validation/adminLogin");
const validateSubjectRegisterInput = require("../validation/subjectRegister");

//Models
const Subject = require("../models/Subject");
const Student = require("../models/student");
const Faculty = require("../models/Faculty");
const Admin = require("../models/admin");

//Config
// const keys = require("../config/key");
const dotenv = require("dotenv");
dotenv.config();

exports.addAdmin = async (req, res, next) => {
  try {
    const existingAdmins = await Admin.countDocuments();
    if (existingAdmins > 0 && !req.user) return res.status(403).json({success:false,message:"Admin registration is closed. Login as admin to add accounts."});
    const { errors, isValid } = validateAdminRegisterInput(req.body);

    if (!isValid) {
      return res.status(400).json(errors);
    }

    const { name, email, department, contactNumber } = req.body;

    const admin = await Admin.findOne({ email });

    if (admin) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    const avatarUrl = gravatar.url(email, { s: "200", r: "pg", d: "mm" });

    let departmentHelper;
    if (department === "C.S.E") {
      departmentHelper = "01";
    } else if (department === "E.C.E") {
      departmentHelper = "02";
    } else if (department === "I.T") {
      departmentHelper = "03";
    } else if (department === "Mechanical") {
      departmentHelper = "04";
    } else if (department === "Civil") {
      departmentHelper = "05";
    } else if (department === "E.E.E") {
      departmentHelper = "06";
    } else {
      departmentHelper = "00";
    }

    const admins = await Admin.find({ department });
    let helper;

    if (admins.length < 10) {
      helper = "00" + admins.length.toString();
    } else if (admins.length < 100 && admins.length > 9) {
      helper = "0" + admins.length.toString();
    } else {
      helper = admins.length.toString();
    }

    let hashedPassword;
    hashedPassword = await bcrypt.hash(req.body.password && req.body.password.length>=6 ? req.body.password : "CampusVue@123", 10);

    var date = new Date();
    const joiningYear = date.getFullYear();
    var components = ["ADM", joiningYear, departmentHelper, helper];

    var registrationNumber = components.join("");

    const newAdmin = await new Admin({
      name,
      email,
      password: hashedPassword,
      joiningYear,
      registrationNumber,
      department,
      avatar: {
        public_id: "123",
        url: avatarUrl,
      },
      contactNumber,
    });

    await newAdmin.save();
    return res.status(200).json({
      success: true,
      message: "Admin registerd successfully",
      response: {registrationNumber:newAdmin.registrationNumber,email:newAdmin.email,name:newAdmin.name},
    });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

exports.adminLogin = async (req, res, next) => {
  try {
    const { errors, isValid } = validateAdminLoginInput(req.body);
    if (!isValid) {
      return res.status(400).json(errors);
    }

    const { registrationNumber, password } = req.body;

    const admin = await Admin.findOne({ registrationNumber });
    if (!admin) {
      errors.registrationNumber = "Registration number not found";
      return res.status(404).json(errors);
    }

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      errors.password = "Wrong Admin Password";
      return res.status(404).json(errors);
    }

    const payload = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      contactNumber: admin.contactNumber,
      avatar: admin.avatar,
      registrationNumber: admin.registrationNumber,
      joiningYear: admin.joiningYear,
      department: admin.department,
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
      (err, token) => {
        res.json({
          success: true,
          token: "Bearer " + token,
        });
      }
    );
  } catch (err) {
    console.log("Error in admin login", err.message);
  }
};

exports.addStudent = async (req, res, next) => {
  try {
    const { errors, isValid } = validateStudentRegisterInput(req.body);

    if (!isValid) {
      return res.status(400).json(errors);
    }
    const {
      name,
      email,
      year,
      fatherName,
      department,
      section,
      studentMobileNumber,
      fatherMobileNumber,
    } = req.body;

    const student = await Student.findOne({ email });
    if (student) {
      errors.email = "Email already exist";
      return res.status(400).json(errors);
    }

    const avatarUrl = gravatar.url(email, { s: "200", r: "pg", d: "mm" });
    let departmentHelper;
    if (department === "C.S.E") {
      departmentHelper = "01";
    } else if (department === "E.C.E") {
      departmentHelper = "02";
    } else if (department === "I.T") {
      departmentHelper = "03";
    } else if (department === "Mechanical") {
      departmentHelper = "04";
    } else if (department === "Civil") {
      departmentHelper = "05";
    } else {
      departmentHelper = "06";
    }

    const students = await Student.find({ department });
    let helper;
    if (students.length < 10) {
      helper = "00" + students.length.toString();
    } else if (students.length < 100 && students.length > 9) {
      helper = "0" + students.length.toString();
    } else {
      helper = students.length.toString();
    }

    let hashedPassword;
    hashedPassword = await bcrypt.hash(req.body.password && req.body.password.length>=6 ? req.body.password : "CampusVue@123", 10);
    let date = new Date();
    const batch = date.getFullYear();

    let components = ["STU", batch, departmentHelper, helper];

    let registrationNumber = components.join("");

    const newStudent = await new Student({
      name,
      email,
      password: hashedPassword,
      year,
      fatherName,
      registrationNumber,
      department,
      section,
      batch,
      avatar: {
        public_id: "123",
        url: avatarUrl,
      },
      studentMobileNumber,
      fatherMobileNumber,
    });

    await newStudent.save();

    const subjects = await Subject.find({ year });
    if (subjects.length !== 0) {
      for (let i = 0; i < subjects.length; i++) {
        newStudent.subjects.push(subjects[i]._id);
      }
    }
    await newStudent.save();
    res.status(200).json({ success:true, result:{registrationNumber:newStudent.registrationNumber,email:newStudent.email,name:newStudent.name} });
  } catch (err) {
    console.log("Error in student registration", err.message);
  }
};

exports.addFaculty = async (req, res, next) => {
  try {
    const { errors, isValid } = validateFacultyRegisterInput(req.body);
    //Validation
    if (!isValid) {
      return res.status(400).json(errors);
    }
    const { name, email, designation, department, facultyMobileNumber } =
      req.body;

    const faculty = await Faculty.findOne({ email });
    if (faculty) {
      errors.email = "Email already exist";
      return res.status(400).json(errors);
    }

    const avatarUrl = gravatar.url(req.body.email, {
      s: "200", // Size
      r: "pg", // Rating
      d: "mm", // Default
    });

    let departmentHelper;
    if (department === "C.S.E") {
      departmentHelper = "01";
    } else if (department === "E.C.E") {
      departmentHelper = "02";
    } else if (department === "I.T") {
      departmentHelper = "03";
    } else if (department === "Mechanical") {
      departmentHelper = "04";
    } else if (department === "Civil") {
      departmentHelper = "05";
    } else {
      departmentHelper = "06";
    }

    const faculties = await Faculty.find({ department });
    let helper;
    if (faculties.length < 10) {
      helper = "00" + faculties.length.toString();
    } else if (faculties.length < 100 && faculties.length > 9) {
      helper = "0" + faculties.length.toString();
    } else {
      helper = faculties.length.toString();
    }

    let hashedPassword;
    hashedPassword = await bcrypt.hash(req.body.password && req.body.password.length>=6 ? req.body.password : "CampusVue@123", 10);
    let date = new Date();
    const joiningYear = date.getFullYear();
    let components = ["FAC", joiningYear, departmentHelper, helper];

    let registrationNumber = components.join("");
    const newFaculty = await new Faculty({
      name,
      email,
      designation,
      password: hashedPassword,
      department,
      facultyMobileNumber,
      avatar: {
        public_id: "123",
        url: avatarUrl,
      },
      registrationNumber,
      joiningYear,
    });
    await newFaculty.save();
    res.status(200).json({ success:true, result:{registrationNumber:newFaculty.registrationNumber,email:newFaculty.email,name:newFaculty.name} });
  } catch (err) {
    res
      .status(400)
      .json({ message: `Error in adding new Faculty", ${err.message}` });
  }
};

exports.addSubject = async (req, res, next) => {
  try {
    const { errors, isValid } = validateSubjectRegisterInput(req.body);
    if (!isValid) {
      return res.status(400).json(errors);
    }

    const { totalLectures, department, subjectCode, subjectName, year } =
      req.body;
    const subject = await Subject.findOne({ subjectCode });

    if (subject) {
      errors.subjectCode = "Given Subject is already added";
      return res.status(400).json(errors);
    }

    const newSubject = await new Subject({
      totalLectures,
      department,
      subjectCode,
      subjectName,
      year,
    });
    await newSubject.save();

    const students = await Student.find({ department, year });
    if (students.length === 0) {
      errors.department = "No branch found for given subject";
      return res.status(400).json(errors);
    } else {
      for (let i = 0; i < students.length; i++) {
        students[i].subjects.push(newSubject._id);
        await students[i].save();
      }
      res.status(200).json({ newSubject });
    }
  } catch (err) {
    console.log(`Error in adding new subject", ${err.message}`);
  }
};

exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    if (students.length === 0) {
      return res.status(404).json({ message: "No students found" });
    }

    res.status(200).json({ result: students });
  } catch (err) {
    res
      .status(400)
      .json({ message: `Error in getting all students", ${err.message}` });
  }
};

exports.getAllFaculty = async (req, res, next) => {
  try {
    const faculties = await Faculty.find({});
    if (faculties.length === 0) {
      return res.status(404).json({ message: "No Record Found" });
    }
    res.status(200).json({ result: faculties });
  } catch (err) {
    res
      .status(400)
      .json({ message: `Error in getting all faculties", ${err.message}` });
  }
};

exports.getAllSubjects = async (req, res, next) => {
  try {
    const allSubjects = await Subject.find({});
    if (!allSubjects) {
      return res
        .status(404)
        .json({ message: "You havent registered any subject yet." });
    }
    res.status(200).json(allSubjects);
  } catch (err) {
    res
      .status(400)
      .json({ message: `Error in getting all Subjects", ${err.message}` });
  }
};

exports.getStudents = async (req, res, next) => {
  try {
    const { department, year } = req.body;
    const allStudents = await Student.find({ department, year });
    res.status(200).json({ result: allStudents });
  } catch (err) {
    console.log("Error in gettting all students", err.message);
  }
};

exports.getFaculty = async (req, res, next) => {
  try {
    const { department } = req.body;
    const allFaculties = await Faculty.find({ department });
    res.status(200).json({ result: allFaculties });
  } catch (err) {
    console.log("Error in gettting all faculties", err.message);
  }
};

exports.getSubjects = async (req, res, next) => {
  try {
    const { department, year } = req.body;
    const allSubjects = await Subject.find({ department, year });
    res.status(200).json({ result: allSubjects });
  } catch (err) {
    console.log("Error in gettting all students", err.message);
  }
};

exports.seedDemo = async (req,res) => {
  try {
    const password = await bcrypt.hash("Demo@123",10);
    const avatar={public_id:"demo",url:"https://www.gravatar.com/avatar/demo?s=200&d=mm"};
    const upsert=async(Model,doc)=>{ let u=await Model.findOne({email:doc.email}); if(!u){u=await new Model(doc).save();} else { Object.assign(u,doc); await u.save(); } return u.registrationNumber; };
    const admin=await upsert(Admin,{name:"Demo Admin",email:"demo.admin@campusvue.local",password,joiningYear:"2026",registrationNumber:"ADM2026DEMO1",department:"C.S.E",avatar,contactNumber:9999999999});
    const student=await upsert(Student,{name:"Demo Student",email:"demo.student@campusvue.local",password,year:1,fatherName:"Demo",registrationNumber:"STU2026DEMO1",department:"C.S.E",section:"1",batch:"2026",avatar,studentMobileNumber:9999999998,fatherMobileNumber:9999999997});
    const faculty=await upsert(Faculty,{name:"Demo Faculty",email:"demo.faculty@campusvue.local",password,designation:"Professor",department:"C.S.E",facultyMobileNumber:9999999996,avatar,registrationNumber:"FAC2026DEMO1",joiningYear:2026});
    res.json({success:true,password:"Demo@123",admin,student,faculty});
  } catch(err){ res.status(500).json({success:false,message:err.message}); }
};
exports.adminUpdatePassword = async (req,res) => {
  try {
    const {registrationNumber,oldPassword,newPassword,confirmNewPassword}=req.body;
    if(!newPassword||newPassword.length<6||newPassword!==confirmNewPassword) return res.status(400).json({message:"Password mismatch or too short"});
    const admin=await Admin.findOne({registrationNumber});
    if(!admin||!(await bcrypt.compare(oldPassword,admin.password))) return res.status(400).json({message:"Wrong old password"});
    admin.password=await bcrypt.hash(newPassword,10); await admin.save();
    res.json({success:true,message:"Password updated successfully"});
  } catch(err){ res.status(500).json({message:err.message}); }
};
