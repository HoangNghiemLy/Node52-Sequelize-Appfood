import express from 'express';
import rootRouter from './src/routes/root.router.js';

import { handleError } from './src/common/helpers/error.helper.js';

//khởi tạo app
const app = express();
app.use(express.json())

// rootRouter
app.use(rootRouter)

// tập trung lỗi
app.use(handleError)

//run BE
app.listen(3069, () => {
    console.log(`Server Online At Port 3069`)
});