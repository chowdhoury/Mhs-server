const express = require("express");
const router = express.Router();

module.exports = (supabase, bcrypt) => {
  router.post("/signup", async (req, res) => {
    const { user_id, name, password, role } = req.body;
    const password_hash = await bcrypt.hash(password, 10);
    const userData = {
      user_id,
      name,
      password_hash,
      role,
    };
    console.log("Received user data:", userData);
        const { data, error } = await supabase
        .from("users")
        .insert(userData)
        .select();

      if (error) {
        console.error("Database insertion failed:", error);
        res.status(500).send({ error: "Database insertion failed" });
      } else {
        res.status(200).send({ message: "User registered successfully", id: data[0]?.user_id });
      }
    });

  router.get("/signin", async (req, res) => {
    const { user_id, password } = req.body;
        const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("user_id", user_id)
        .single();

      if (error || !data) {
        res.status(404).send({ error: "User not found" });
      } else {
        const passwordMatch = await bcrypt.compare(password, data.password_hash);
        if (passwordMatch) {
          res.status(200).send({ message: "Login successful", user: { id: data.user_id, name: data.name, role: data.role } });
        } else {
          res.status(401).send({ error: "Invalid credentials" });
        }
      }
  });

  router.patch("/update-user", async (req, res) => {
    const { user_id, user_id_cng, name, current_password, new_password } = req.body;
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("user_id", user_id)
      .single();

    if (error || !data) {
      res.status(404).send({ error: "User not found" });
    } else {
      const passwordMatch = await bcrypt.compare(current_password, data.password_hash);
      if (passwordMatch) {
        const updates = {};
        if (user_id_cng) updates.user_id = user_id_cng;
        if (name) updates.name = name;
        if (new_password) updates.password_hash = await bcrypt.hash(new_password, 10);

        const { data: updateData, error: updateError } = await supabase
          .from("users")
          .update(updates)
          .eq("user_id", user_id)
          .select();

        if (updateError) {
          res.status(500).send({ error: "Failed to update user" });
        } else {
            res.status(200).send({ message: "User updated successfully", user: { id: updateData[0]?.user_id, name: updateData[0]?.name, role: updateData[0]?.role } });
        }
      } else {
        res.status(401).send({ error: "Invalid current password" });
      }
    }
  });

  return router;
};
