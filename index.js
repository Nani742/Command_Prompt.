#!/usr/bin/env node
const { program } = require('commander');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { default: chalk } = require('chalk');



program
  .name("mycmd <MyCMD>")
  .description("A simple custom command line app")
  .version("1.0.0");

// add simple "greet" command
program
  .command("greet <name>")
  .description("Say hello to someone")
  .action((name) => {
    console.log(chalk.blueBright(`Hello, ${name}! 👋`));
  });

// the mathematical command in command line.
// Add a "sum" command
program
  .command("sum <a> <b>")
  .description("Add two numbers")
  .action((a, b) => {
    console.log(`>>${Number(a) + Number(b)}`);
  });

// Add a "sum" command
program
  .command("sub <a> <b>")
  .description("Subtraction of two numbers")
  .action((a, b) => {
    console.log(`>>${Number(a) - Number(b)}`);
  });

// add a " mull" command
program
  .command("mul <a> <b>")
  .description("Multplication of two numbers")
  .action((a, b) => {
    console.log(`>>${Number(a) * Number(b)}`);
  });

// add a "div" command
program
  .command("div <a> <b>")
  .description("Division of two numbers")
  .action((a, b) => {
    console.log(`>>${Number(a) / Number(b)}`);
  });

if(!process.argv.slice(2).length) {
  console.log(chalk.blueBright(`Welcome to MyCMD! 🚀
    mycmd greet <name>   → Say hello
    mycmd sum <a> <b>    → Add two numbers
    mycmd --help         → Show help menu
    `));
}

// Path to store tasks
const filepath = path.join(__dirname, "tasks.json");

//Helper: load tasks from file
function loadTasks() {
  if(!fs.existsSync(filepath)) return [];
  const data = fs.readFileSync(filepath, "utf-8");
  return data ? JSON.parse(data) : [];
}

// Helper: Save tasks to file
function saveTasks(tasks) {
  fs.writeFileSync(filepath, JSON.stringify(tasks, null, 2));
}

// 📌 Command: Add task
program
  .command("add <task>")
  .description("Add a new task")
  .action((task) => {
    const tasks = loadTasks();
    tasks.push({ task, done: false });
    saveTasks(tasks);
    console.log(chalk.magentaBright(`✅ Task added: "${task}"`));
  });

// 📌 Command: List tasks
program
  .command("list")
  .description("List all tasks")
  .action(() => {
    const tasks = loadTasks();
    if (tasks.length === 0) {
      console.log(chalk.yellowBright("📭 No tasks found."));
      return;
    }
    console.log("\n📝 Your To-Do List:");
    tasks.forEach((t, i) => {
      const status = t.done ? "✔️" : "❌";
      console.log(chalk.cyanBright(`${i + 1}. ${t.task} ${status}`));
    });
    console.log();
  });

// 📌 Command: Remove task
program
  .command("remove <index>")
  .description("Remove a task by index number")
  .action((index) => {
    const tasks = loadTasks();
    const i = parseInt(index) - 1;
    if (i < 0 || i >= tasks.length) {
      console.log(chalk.cyanBright("⚠️ Invalid task number."));
      return;
    }
    const removed = tasks.splice(i, 1);
    saveTasks(tasks);
    console.log(chalk.yellowBright(`🗑️ Removed task: "${removed[0].task}"`));
  });

// 📌 Command: Mark task complete
program
  .command("done <index>")
  .description("Mark a task as completed")
  .action((index) => {
    const tasks = loadTasks();
    const i = parseInt(index) - 1;
    if (i < 0 || i >= tasks.length) {
      console.log(chalk.redBright("⚠️ Invalid task number."));
      return;
    }
    tasks[i].done = true;
    saveTasks(tasks);
    console.log(chalk.redBright(`🎯 Task completed: "${tasks[i].task}"`));
  });

// 📌 Command: Clear all
program
  .command("clear")
  .description("Clear all tasks")
  .action(() => {
    saveTasks([]);
    console.log(chalk.greenBright("🧹 All tasks cleared!"));
  });

//
// 🧩 UTILITY COMMANDS
//

// 🕒 Current Time
program
  .command('time')
  .description('Show current time')
  .action(() => {
    const time = new Date().toLocaleTimeString();
    console.log(chalk.bgYellowBright(`🕒 Current Time: ${time}`));
  });

// 📅 Current Date
program
  .command('date')
  .description('Show current date')
  .action(() => {
    const date = new Date().toLocaleDateString();
    console.log(chalk.bgWhiteBright(`📅 Current Date: ${date}`));
  });

// 💻 System Info
program
  .command('system')
  .description('Display system info')
  .action(() => {
    console.log(chalk.bgWhite('💻 System Info:'));
    console.log(chalk.bgWhiteBright(`OS: ${os.type()} ${os.release()}`));
    console.log(chalk.bgWhiteBright(`CPU: ${os.cpus()[0].model}`));
    console.log(chalk.bgWhiteBright(`Total Memory: ${(os.totalmem() / 1024 / 1024).toFixed(2)} MB`));
    console.log(chalk.bgWhiteBright(`Free Memory: ${(os.freemem() / 1024 / 1024).toFixed(2)} MB`));
  });

// 📂 Current Directory Path
program
  .command('path')
  .description('Show current working directory')
  .action(() => {
    console.log(chalk.bgWhiteBright(`📂 Current Directory: ${process.cwd()}`));
  });

//
// 🎉 FUN COMMANDS
//

// 😂 Random Joke
program
  .command('joke')
  .description('Tell a random joke')
  .action(() => {
    const jokes = [
      "Why don’t programmers like nature? It has too many bugs.",
      "Why do Java developers wear glasses? Because they don’t C#.",
      "How do you comfort a JavaScript bug? You console it.",
    ];
    const random = Math.floor(Math.random() * jokes.length);
    console.log(chalk.bgMagenta(`😂 ${jokes[random]}`));
  });

// 💬 Random Quote
program
  .command('quote')
  .description('Show a random motivational quote')
  .action(() => {
    const quotes = [
      "“Code is like humor. When you have to explain it, it’s bad.” – Cory House",
      "“Experience is the name everyone gives to their mistakes.” – Oscar Wilde",
      "“Fix the cause, not the symptom.” – Steve Maguire",
    ];
    const random = Math.floor(Math.random() * quotes.length);
    console.log(chalk.bgGreenBright(`💬 ${quotes[random]}`));
  });

// 🌦️ Fake Weather Info
program
  .command('weather <city>')
  .description('Show fake weather info for a city')
  .action((city) => {
    const weather = ["☀️ Sunny", "🌧️ Rainy", "⛅ Cloudy", "🌩️ Stormy"];
    const random = Math.floor(Math.random() * weather.length);
    console.log(chalk.bgCyan(`Weather in ${city}: ${weather[random]}`));
  });

  // 📁 File / Project Management Commands
//
program
  .command('create-file <filename>')
  .description('Create a new file')
  .action((filename) => {
    if (fs.existsSync(filename)) return console.log(chalk.red('❌ File already exists.'));
    fs.writeFileSync(filename, '');
    console.log(chalk.green(`✅ File "${filename}" created successfully.`));
  });

program
  .command('delete-file <filename>')
  .description('Delete a file')
  .action((filename) => {
    if (!fs.existsSync(filename)) return console.log(chalk.red('❌ File not found.'));
    fs.unlinkSync(filename);
    console.log(chalk.red(`🗑️ Deleted file: ${filename}`));
  });

program
  .command('list-files')
  .description('List all files in current directory')
  .action(() => {
    const files = fs.readdirSync(process.cwd());
    console.log(chalk.blueBright('📂 Files & Folders:'));
    files.forEach((file) => console.log(`  - ${chalk.white(file)}`));
  });

program
  .command('make-dir <dirname>')
  .description('Create a new directory')
  .action((dirname) => {
    if (fs.existsSync(dirname)) return console.log(chalk.red('❌ Directory already exists.'));
    fs.mkdirSync(dirname);
    console.log(chalk.green(`📁 Directory "${dirname}" created.`));
  });

program
  .command('delete-dir <dirname>')
  .description('Delete a directory')
  .action((dirname) => {
    if (!fs.existsSync(dirname)) return console.log(chalk.red('❌ Directory not found.'));
    fs.rmdirSync(dirname, { recursive: true });
    console.log(chalk.red(`🗑️ Directory "${dirname}" deleted.`));
  });

program
  .command('rename <oldname> <newname>')
  .description('Rename a file or folder')
  .action((oldname, newname) => {
    if (!fs.existsSync(oldname)) return console.log(chalk.red('❌ Source not found.'));
    fs.renameSync(oldname, newname);
    console.log(chalk.green(`✏️ Renamed "${oldname}" → "${newname}"`));
  });

program
  .command('file-info <filename>')
  .description('Show file information')
  .action((filename) => {
    if (!fs.existsSync(filename)) return console.log(chalk.red('❌ File not found.'));
    const stats = fs.statSync(filename);
    console.log(chalk.blueBright(`📄 File Info for "${filename}":`));
    console.log(`Size: ${stats.size} bytes`);
    console.log(`Created: ${stats.birthtime}`);
    console.log(`Modified: ${stats.mtime}`);
  });

program.parse(process.argv);
