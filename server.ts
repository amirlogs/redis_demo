import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import axios from "axios";

const PORT = 4001;

// middlewares
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

// endpoints
app.get("/", (req: Request, res: Response) => {
  res.end("its working fine");
});

app.get("/photo", async (req: Request, res: Response) => {
  const { albumId } = req.query;

  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/photos",
    {
      params: { albumId: albumId },
    },
  );
  return res.json(response.data);
});

app.get("/photo/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/photos/${id}`,
  );
  res.json(response.data);
});

// listen
app.listen(PORT, (err: any) => {
  console.log(`running on http://localhost:${PORT}`);
  if (err) throw err;
});
