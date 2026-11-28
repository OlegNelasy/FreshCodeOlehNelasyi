// const fs = require('fs');
// console.log(fs);
const { readdir, 
    readdirSync, 
    readFileSync,
    readFile, 
    promises: { readdir: readdirPromise, readFile: readFilePromise } 
} = require('fs');

const path = './';



try {
  console.log('Sync:', readdirSync(path));
} catch (err) {
  console.error('Sync error:', err);
}



readdir(path, (err, files) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Async:', files);
});



readdirPromise(path)
  .then((data) => console.log('Promises:', data))
  .catch((err) => console.error('Promises error:', err));



  async function readDirAsync() {
  try {
    const data = await readdirPromise(path);
    console.log('Async/Await:', data);
  } catch (err) {
    console.error('Async/Await error:', err);
  }
}
readDirAsync();



try {
  const files = readdirSync(path);
  const jsFiles = files.filter((file) => file.endsWith('.js'));

  jsFiles.forEach((file) => {
    const content = readFileSync(file, 'utf-8');
    console.log(`=== Sync: ${file} ===`);
    console.log(content);
  });
} catch (err) {
  console.error('Sync read JS error:', err);
}



readdir(path, (err, files) => {
  if (err) {
    console.error('Async readdir error:', err);
    return;
  }

  const jsFiles = files.filter((file) => file.endsWith('.js'));

  jsFiles.forEach((file) => {
    readFile(file, 'utf-8', (err, content) => {
      if (err) {
        console.error(`Async read ${file} error:`, err);
        return;
      }
      console.log(`=== Async: ${file} ===`);
      console.log(content);
    });
  });
});



readdirPromise(path)
  .then((files) => {
    const jsFiles = files.filter((file) => file.endsWith('.js'));

    jsFiles.forEach((file) => {
      readFilePromise(file, 'utf-8')
        .then((content) => {
          console.log(`=== Promises: ${file} ===`);
          console.log(content);
        })
        .catch((err) => console.error(`Promises read ${file} error:`, err));
    });
  })
  .catch((err) => console.error('Promises readdir error:', err));

  
  
  async function readJsFilesAsync() {
  try {
    const files = await readdirPromise(path);
    const jsFiles = files.filter((file) => file.endsWith('.js'));

    for (const file of jsFiles) {
      const content = await readFilePromise(file, 'utf-8');
      console.log(`=== Async/Await: ${file} ===`);
      console.log(content);
    }
  } catch (err) {
    console.error('Async/Await read JS error:', err);
  }
}
readJsFilesAsync();