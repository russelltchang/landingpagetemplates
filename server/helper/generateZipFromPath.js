let JSZip = require("jszip");
let fs = require("fs");

const addFilesFromDirectoryToZip = (directoryPath = "", zip) => {
  const directoryContents = fs.readdirSync(directoryPath, {
    withFileTypes: true,
  });

  directoryContents.forEach(({ name }) => {
    const path = `${directoryPath}/${name}`;

    if (fs.statSync(path).isFile()) {
      zip.file(path, fs.readFileSync(path), { binary: true });
    }

    if (fs.statSync(path).isDirectory()) {
      addFilesFromDirectoryToZip(path, zip);
    }
  });
};

const convertZip = async (directoryPath = "") => {
  const zip = new JSZip();
  addFilesFromDirectoryToZip(directoryPath, zip);
  const zipAsBase64 = await zip.generateAsync({ type: "base64" });
  return zipAsBase64;
};

module.exports = convertZip;
