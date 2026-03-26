const { execSync } = require("child_process");
const fs = require("fs");

const makeDailyCommit = () => {
  try {
    // Change directory to the Git repository
    const repoPath = "./";
    process.chdir(repoPath);

    execSync("git checkout main");
    execSync("git fetch origin main");
    execSync("git reset --hard origin/main");

    const date = new Date().toISOString();
    const message = `Daily commit for ${date}`;

    fs.writeFileSync("temp.txt", message);

    execSync("git add temp.txt");
    execSync(`git commit -m "${message}"`);
    execSync("git push origin main");

    fs.unlinkSync("temp.txt");
  } catch (error) {
    console.error("Error during daily commit:", error);
  }
};

makeDailyCommit();
