import app from "./app.js";
import { connectDB } from "./database/database.js";
import "dotenv/config";

const PORT = process.env.PORT || 5010;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});