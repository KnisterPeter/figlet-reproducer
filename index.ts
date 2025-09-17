import figlet from "figlet";

const output = new Promise((resolve, reject) => {
  figlet("text", (err, result) => {
    if (err) return reject(err);
    resolve(result);
  });
});
console.log(output);
