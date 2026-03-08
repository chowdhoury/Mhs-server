require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY,
);

const authRoutes = require("./routes/auth")(supabase, bcrypt);

app.get("/", (req, res) => {
  res.send("মোড়াগাছা মাধ্যামিক বিদ্যালয়ের এপিআই সেকশনে তে আপনাকে স্বাগতম!");
});

app.use("/auth", authRoutes);

// ----------------------------Users----------------------------------//

// app.get("/api/user", async (req, res) => {
//   const { data, error } = await supabase.from("users").select("*");
//   if (error) {
//     res.status(500).send({ error: "Database retrieval failed" });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.post("/api/user", async (req, res) => {
//   const userDetails = req.body;
//   const { data, error } = await supabase
//     .from("users")
//     .insert(userDetails)
//     .select();

//   if (error) {
//     res.status(500).send({ error: "Database insertion failed" });
//   } else {
//     res.status(200).send({ message: "User added successfully", id: data[0]?.user_id });
//   }
// });

// app.patch("/api/user/:user_id", async (req, res) => {
//   const userId = req.params.user_id;
//   const updatedDetails = req.body;
//   const { error } = await supabase
//     .from("users")
//     .update(updatedDetails)
//     .eq("user_id", userId);

//   if (error) {
//     res.status(500).send({ error: "Database update failed" });
//   } else {
//     res.status(200).send({ message: "User updated successfully" });
//   }
// });

// app.delete("/api/user/:user_id", async (req, res) => {
//   const userId = req.params.user_id;
//   const { error } = await supabase
//     .from("users")
//     .update({ is_deleted: true })
//     .eq("user_id", userId);

//   if (error) {
//     res.status(500).send({ error: "Database deletion failed" });
//   } else {
//     res.status(200).send({ message: "User deleted successfully" });
//   }
// });

// -------------------------------------------------------------------//

// ----------------------------Notice----------------------------------//

// app.post("/api/notices", async (req, res) => {
//   const noticeDetails = req.body;
//   const { data, error } = await supabase
//     .from("notices")
//     .insert(noticeDetails)
//     .select();

//   if (error) {
//     res.status(500).send({ error: "Database insertion failed" });
//   } else {
//     res
//       .status(200)
//       .send({ message: "Notice added successfully", id: data[0]?.notice_id });
//   }
// });

// app.get("/api/notices", async (req, res) => {
//   const { data, error } = await supabase.from("notices").select("*");

//   if (error) {
//     console.error("Supabase error:", error);
//     res
//       .status(500)
//       .send({ error: "Database retrieval failed", details: error.message });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.get("/api/notices/:notice_id", async (req, res) => {
//   const noticeId = req.params.notice_id;
//   const { data, error } = await supabase
//     .from("notices")
//     .select("*")
//     .eq("notice_id", noticeId);

//   if (error) {
//     res.status(500).send({ error: "Database retrieval failed" });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.patch("/api/notices/:notice_id", async (req, res) => {
//   const noticeId = req.params.notice_id;
//   const updatedDetails = req.body;
//   const { error } = await supabase
//     .from("notices")
//     .update(updatedDetails)
//     .eq("notice_id", noticeId);

//   if (error) {
//     res.status(500).send({ error: "Database update failed" });
//   } else {
//     res.status(200).send({ message: "Notice updated successfully" });
//   }
// });

// app.delete("/api/notices/:notice_id", async (req, res) => {
//   const noticeId = req.params.notice_id;
//   const { error } = await supabase
//     .from("notices")
//     .update({ is_deleted: true })
//     .eq("notice_id", noticeId);

//   if (error) {
//     res.status(500).send({ error: "Database deletion failed" });
//   } else {
//     res.status(200).send({ message: "Notice deleted successfully" });
//   }
// });

// -------------------------------------------------------------------//

// ------------------------Photo Gallery------------------------------//
// app.post("/api/photo_gallery", async (req, res) => {
//   const photoDetails = req.body;
//   console.log(photoDetails);
//   const { data, error } = await supabase
//     .from("photo_gallery")
//     .insert(photoDetails)
//     .select();

//   if (error) {
//     res.status(500).send({ error: "Database insertion failed" });
//   } else {
//     res
//       .status(200)
//       .send({ message: "Photo added successfully", id: data[0]?.photo_id });
//   }
// });

// app.get("/api/photo_gallery", async (req, res) => {
//   const { data, error } = await supabase.from("photo_gallery").select("*");

//   if (error) {
//     res.status(500).send({ error: "Database retrieval failed" });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.patch("/api/photo_gallery/:photo_id", async (req, res) => {
//   const photoId = req.params.photo_id;
//   const updatedDetails = req.body;
//   const { error } = await supabase
//     .from("photo_gallery")
//     .update(updatedDetails)
//     .eq("photo_id", photoId);

//   if (error) {
//     res.status(500).send({ error: "Database update failed" });
//   } else {
//     res.status(200).send({ message: "Photo updated successfully" });
//   }
// });

// app.delete("/api/photo_gallery/:photo_id", async (req, res) => {
//   const photoId = req.params.photo_id;
//   const { error } = await supabase
//     .from("photo_gallery")
//     .update({ is_deleted: true })
//     .eq("photo_id", photoId);

//   if (error) {
//     res.status(500).send({ error: "Database deletion failed" });
//   } else {
//     res.status(200).send({ message: "Photo deleted successfully" });
//   }
// });
// -------------------------------------------------------------------//

// ------------------------Chairman----------------------------------//
// app.post("/api/chairmen", async (req, res) => {
//   const chairmanDetails = req.body;
//   const { data, error } = await supabase
//     .from("chairmen")
//     .insert(chairmanDetails)
//     .select();

//   if (error) {
//     res.status(500).send({ error: "Database insertion failed" });
//   } else {
//     res.status(200).send({
//       message: "Chairman added successfully",
//       id: data[0]?.chairman_id,
//     });
//   }
// });

// app.get("/api/chairmen", async (req, res) => {
//   const { data, error } = await supabase.from("chairmen").select("*");

//   if (error) {
//     res.status(500).send({ error: "Database retrieval failed" });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.patch("/api/chairmen/:chairman_id", async (req, res) => {
//   const chairmanId = req.params.chairman_id;
//   const updatedDetails = req.body;
//   const { error } = await supabase
//     .from("chairmen")
//     .update(updatedDetails)
//     .eq("chairman_id", chairmanId);

//   if (error) {
//     res.status(500).send({ error: "Database update failed" });
//   } else {
//     res.status(200).send({ message: "Chairman updated successfully" });
//   }
// });

// app.delete("/api/chairmen/:chairman_id", async (req, res) => {
//   const chairmanId = req.params.chairman_id;
//   const { error } = await supabase
//     .from("chairmen")
//     .delete()
//     .eq("chairman_id", chairmanId);

//   if (error) {
//     res.status(500).send({ error: "Database deletion failed" });
//   } else {
//     res.status(200).send({ message: "Chairman deleted successfully" });
//   }
// });
// -------------------------------------------------------------------//

// ------------------------Headmaster----------------------------------//
// app.post("/api/headmasters", async (req, res) => {
//   const headmasterDetails = req.body;
//   const { data, error } = await supabase
//     .from("headmasters")
//     .insert(headmasterDetails)
//     .select();

//   if (error) {
//     res.status(500).send({ error: "Database insertion failed" });
//   } else {
//     res.status(200).send({
//       message: "Headmaster added successfully",
//       id: data[0]?.headmaster_id,
//     });
//   }
// });

// app.get("/api/headmasters", async (req, res) => {
//   const { data, error } = await supabase.from("headmasters").select("*");

//   if (error) {
//     res.status(500).send({ error: "Database retrieval failed" });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.patch("/api/headmasters/:headmaster_id", async (req, res) => {
//   const headmasterId = req.params.headmaster_id;
//   const updatedDetails = req.body;
//   const { error } = await supabase
//     .from("headmasters")
//     .update(updatedDetails)
//     .eq("headmaster_id", headmasterId);

//   if (error) {
//     res.status(500).send({ error: "Database update failed" });
//   } else {
//     res.status(200).send({ message: "Headmaster updated successfully" });
//   }
// });

// app.delete("/api/headmasters/:headmaster_id", async (req, res) => {
//   const headmasterId = req.params.headmaster_id;
//   const { error } = await supabase
//     .from("headmasters")
//     .delete()
//     .eq("headmaster_id", headmasterId);

//   if (error) {
//     res.status(500).send({ error: "Database deletion failed" });
//   } else {
//     res.status(200).send({ message: "Headmaster deleted successfully" });
//   }
// });
// -------------------------------------------------------------------//

//---------------------------Employees---------------------------------//
// app.get("/api/employees", async (req, res) => {
//   const { data, error } = await supabase.from("employees").select("*");
//   if (error) {
//     res.status(500).send({ error: "Database retrieval failed" });
//   } else {
//     res.status(200).send(data);
//   }
// });

// app.post("/api/employees", async (req, res) => {
//   const employeeDetails = req.body;
//   const { data, error } = await supabase
//     .from("employees")
//     .insert(employeeDetails)
//     .select();
//   if (error) {
//     res.status(500).send({ error: "Database insertion failed" });
//   } else {
//     res
//       .status(200)
//       .send({ message: "Employee added successfully", id: data[0]?.employee_id });
//   }
// });

// app.patch("/api/employees/:employee_id", async (req, res) => {
//   const employeeId = req.params.employee_id;
//   const updatedDetails = req.body;
//   const { error } = await supabase
//     .from("employees")
//     .update(updatedDetails)
//     .eq("employee_id", employeeId);
//   if (error) {
//     res.status(500).send({ error: "Database update failed" });
//   } else {
//     res.status(200).send({ message: "Employee updated successfully" });
//   }
// });

// app.delete("/api/employees/:employee_id", async (req, res) => {
//   const employeeId = req.params.employee_id;
//   const { error } = await supabase
//     .from("employees")
//     .update({ is_deleted: true })
//     .eq("employee_id", employeeId);
//   if (error) {
//     res.status(500).send({ error: "Database deletion failed" });
//   } else {
//     res.status(200).send({ message: "Employee deleted successfully" });
//   }
// });
// -------------------------------------------------------------------//

// ------------------------Home Page Data------------------------------//
// app.get("/api/home", async (req, res) => {
//   try {
//     const [notices, banners, photos, chairmen, headmasters, contacts] =
//       await Promise.all([
//         supabase
//           .from("notices")
//           .select("*")
//           .order("notice_id", { ascending: false })
//           .limit(5),
//         supabase
//           .from("banners")
//           .select("*")
//           .eq("is_active", 1)
//           .order("banner_id", { ascending: false }),
//         supabase
//           .from("photo_gallery")
//           .select("*")
//           .order("photo_id", { ascending: false })
//           .limit(6),
//         supabase
//           .from("chairmen")
//           .select("*")
//           .order("chairman_id", { ascending: false })
//           .limit(1),
//         supabase
//           .from("headmasters")
//           .select("*")
//           .order("headmaster_id", { ascending: false })
//           .limit(1),
//         supabase
//           .from("employees")
//           .select("*")
//           .order("employee_id", { ascending: true }),
//       ]);

//     // Check for any errors
//     if (
//       notices.error ||
//       banners.error ||
//       photos.error ||
//       chairmen.error ||
//       headmasters.error ||
//       contacts.error
//     ) {
//       throw new Error("One or more queries failed");
//     }

//     res.status(200).send({
//       notices: notices.data,
//       banners: banners.data,
//       photos: photos.data,
//       chairmen: chairmen.data,
//       headmasters: headmasters.data,
//       contacts: contacts.data,
//     });
//   } catch (err) {
//     console.error("Database retrieval failed:", err);
//     res.status(500).send({ error: "Database retrieval failed" });
//   }
// });
// -------------------------------------------------------------------//

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
