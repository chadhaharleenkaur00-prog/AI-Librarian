import express from 'express';
import fetchResponseRoute from './routes/fetchResponseRoute';

const app = express();
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', fetchResponseRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 