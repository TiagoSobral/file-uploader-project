import multer from 'multer';

const upload = multer({ dest: 'uploads/', limits: { fileSize: 100 } });
const uploadMiddlewares = upload.single('uploaded-file');

export { uploadMiddlewares };
