import router from 'express';
import {fetchResponseController} from '../controllers/fetchResponseController';

const fetchResponseRoute = router.Router();

fetchResponseRoute.post('/fetch-response', fetchResponseController);
export default fetchResponseRoute;  