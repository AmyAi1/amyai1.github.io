import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
const dir = '../assets/images/travel/';
const photos = {};
for (const file of readdirSync(dir).filter(f => /\.jpe?g$/i.test(f))) {
  photos[file] = 'data:image/jpeg;base64,' + readFileSync(dir + file, 'base64');
}
writeFileSync('../travel-local.js', 'window.travelPhotos = ' + JSON.stringify(photos) + ';');
