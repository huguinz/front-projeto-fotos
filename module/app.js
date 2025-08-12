'use strict'

export const getPhotos = async () => {
    const url = ''
    const response = await fetch(url)
    const data = await response.json()

    return data
}