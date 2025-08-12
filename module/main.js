'use strict'

import { getPhotos } from "./app.js";

;(async function  createImages() {
    const photosData = await getPhotos()
    const containerImg = document.querySelector('.container_images')

    console.log('oi')
})()
