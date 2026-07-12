import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp");
    },
    filename: function (req, file, cb) {
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}-${file.originalname}`);
    }
});

const imageMimeTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
const videoMimeTypes = ["video/mp4", "video/webm", "video/quicktime", "video/x-matroska"];

const imageFileFilter = (req, file, cb) => {
  if (imageMimeTypes.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  cb(new Error("Only image files are allowed"), false);
};

const videoUploadFileFilter = (req, file, cb) => {
  if (file.fieldname === "videoFile" && videoMimeTypes.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  if (file.fieldname === "thumbnail" && imageMimeTypes.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  if (file.fieldname === "videoFile") {
    cb(new Error("Only video files are allowed for videoFile"), false);
    return;
  }

  cb(new Error("Only image files are allowed for thumbnail"), false);
};

export const uploadUsingMulter = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: imageFileFilter,
});

export const uploadVideoUsingMulter = multer({
	storage,
	limits: { fileSize: 200 * 1024 * 1024 },
	fileFilter: videoUploadFileFilter,
});
