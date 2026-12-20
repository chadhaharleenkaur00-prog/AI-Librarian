import fetchResponseService  from '../services/fetchResponseService';

export async function fetchResponseController(req: any, res: any) {
  console.log("Controller reached!");

  console.log("Request body:", req.body);
  
  const { prompt } = req.body;

  try {
    console.log("Calling Gemini service...");
    const response = await fetchResponseService(prompt);
    console.log("Gemini response received!");
    res.json(response);
    console.log(response.candidates[0].content.parts[0].text);
  } catch (error) {
    console.error('Error in fetchResponseController:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}