const express = require("express");
const router = express.Router();

module.exports = (supabase) => {
  router.get("/", async (req, res) => {
    try {
      const [notices, photos] = await Promise.all([
        supabase
          .from("notices")
          .select("*")
          .order("notice_id", { ascending: false })
          .limit(5),
        supabase
          .from("photo_gallery")
          .select("*")
          .order("photo_id", { ascending: false })
          .limit(6),
      ]);

      // Check for any errors
      const errors = {
        notices: notices.error,
        photos: photos.error,
      };

      const failedQueries = Object.entries(errors)
        .filter(([_, error]) => error)
        .map(([name, error]) => `${name}: ${error.message}`);

      if (failedQueries.length > 0) {
        console.error("Query errors:", failedQueries);
        throw new Error(`Queries failed: ${failedQueries.join(", ")}`);
      }

      res.status(200).send({
        notices: notices.data,
        photos: photos.data,
      });
    } catch (err) {
      console.error("Database retrieval failed:", err);
      res.status(500).send({ error: "Database retrieval failed" });
    }
  });

  return router;
};
