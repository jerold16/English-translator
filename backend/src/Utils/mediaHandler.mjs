import dotenv from 'dotenv'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

dotenv.config()

let imageFields = [
    { name: 'image', single: true },
    { name: 'event', single: true },
    { name: 'profile', single: true },
    { name: 'audio', single: true },

]

let createStorage = (folder) => multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `static/${folder}`)
    },
    filename: (req, file, cb) => {
        cb(null, path.basename(file.originalname.replace(/ /g, ''), path.extname(file.originalname)) + '_' + Date.now() + path.extname(file.originalname))
    }
})


let createUploader = (folderName) => multer({
    storage: createStorage(folderName),
    limits: { 
        fieldSize: 20 * 1024 * 1024,
        fileSize: 20 * 1024 * 1024 
    }
})

let generateHandler = (uploader) => uploader.fields(
    imageFields.map((obj) => ({
        name: obj.name,
        maxCount: obj.single ? 1 : undefined
    }))
)


// Uploader
let imageUploader = createUploader('image')
let eventUploader = createUploader('event')
let profileUploader = createUploader('profile')
let blogImageUploader = createUploader('blog')
let audioUploader = createUploader('audio')

// Handler
export let imageHandler = generateHandler(imageUploader)
export let eventHandler = generateHandler(eventUploader)
export let profileHandler = generateHandler(profileUploader)
export let blogImageHandler = generateHandler(blogImageUploader)
export let audioHandler = generateHandler(audioUploader)


// Link generator

export let imageLinkHandler = (storage) => (request, response, next) => {
    const { body } = request
    let imageUrl = `${process.env.PROTOCOL}://${request.get('host')}/${storage}`
    if (!request.files || Object.keys(request.files)?.length == 0) {
        console.log("No files found");
        return next()
    }
    // Process image fields
    imageFields.forEach(({ name, single }) => {
        if (request.files[name]) {
            if (single) {
                const image = request.files[name][0];
                const imagePath = `${imageUrl}/${image.filename}`
                body[name] = imagePath
            } else {
                const allImages = request.files[name]
                const allImagePath = allImages.map((file) => `${imageUrl}/${file.filename}`)
                body[name] = [body[name], ...allImagePath].flat()?.filter((val) => val != undefined && val != null);
            }
        }
    })
    // Move forward
    next()
}

export let audioLinkHandler = imageLinkHandler('audio')


export let deleteImageFromFileSystem = (fileLink, folderName, request) => {

    let filename = fileLink?.slice(`${process.env.PROTOCOL}://${request.get('host')}/${folderName}/`.length)
    console.log(filename);
    const currentPath = fileURLToPath(import.meta.url)
    const projectRoot = path.resolve(path.dirname(currentPath), '../../')
    const imagePath = path.join(projectRoot, 'static', folderName, filename)
    if (fs.existsSync(imagePath)) {
        // Attempt to delete the file
        fs.unlink(imagePath, (err) => {
            if (err) {
                console.error(`Failed to delete image file ${filename}: ${err}`);
            } else {
                console.log(`Image file ${filename} deleted successfully`);
            }
        });
    } else {
        console.log(`Image file ${filename} does not exist`);
    }
}