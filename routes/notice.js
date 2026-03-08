const express = require("express");
const router = express.Router();

module.exports = (supabase, bcrypt) => {
  router.post("/", async (req, res) => {
    const noticeDetails = req.body;
    const { data, error } = await supabase
      .from("notices")
      .insert(noticeDetails)
      .select();

    if (error) {
      res.status(500).send({ error: "Database insertion failed" });
    } else {
      res
        .status(200)
        .send({ message: "Notice added successfully", id: data[0]?.notice_id });
    }
  });

  router.get("/", async (req, res) => {
    const { data, error } = await supabase.from("notices").select("*");

    if (error) {
      console.error("Supabase error:", error);
      res
        .status(500)
        .send({ error: "Database retrieval failed", details: error.message });
    } else {
      res.status(200).send(data);
    }
  });

  router.get("/:notice_id", async (req, res) => {
    const noticeId = req.params.notice_id;
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .eq("notice_id", noticeId);

    if (error) {
      res.status(500).send({ error: "Database retrieval failed" });
    } else {
      res.status(200).send(data);
    }
  });

  router.patch("/:notice_id", async (req, res) => {
    const noticeId = req.params.notice_id;
    const updatedDetails = req.body;
    const { error } = await supabase
      .from("notices")
      .update(updatedDetails)
      .eq("notice_id", noticeId);

    if (error) {
      res.status(500).send({ error: "Database update failed" });
    } else {
      res.status(200).send({ message: "Notice updated successfully" });
    }
  });

  router.delete("/:notice_id", async (req, res) => {
    const noticeId = req.params.notice_id;
    const { error } = await supabase
      .from("notices")
      .update({ is_deleted: true })
      .eq("notice_id", noticeId);

    if (error) {
      res.status(500).send({ error: "Database deletion failed" });
    } else {
      res.status(200).send({ message: "Notice deleted successfully" });
    }
  });

  return router;
};
