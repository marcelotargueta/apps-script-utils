/*
 * File:           construir/modulo.js
 * Description:    Runs the three fixed commands of the autonomous build in a project folder: "build" runs the
 *                 project build; "fecha" runs the build and, only if it passes, commits every change with the
 *                 given message; "retoma" saves uncommitted changes in a stash and returns the folder to the
 *                 last commit.
 * Description_pt: Roda os três comandos fixos da construção autônoma na pasta de um projeto: "build" roda o
 *                 build do projeto; "fecha" roda o build e, só se ele passar, faz o commit de todas as mudanças
 *                 com a mensagem dada; "retoma" guarda num stash as mudanças sem commit e devolve a pasta ao
 *                 último commit.
 */

const { execSync, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const COMMANDS = ["build", "fecha", "retoma"];
const STASH_MESSAGE = "incomplete module saved by retoma";

function stop(code, detail) {
  console.error(`❌ ${code} — ${detail}`);
  process.exit(1);
}

function readArgs() {
  const [command, projectDir, message] = process.argv.slice(2);
  if (!COMMANDS.includes(command)) {
    stop(
      "INVALID_COMMAND",
      'usage: build <project> | fecha <project> "<message>" | retoma <project>',
    );
  }
  if (!projectDir || !fs.existsSync(path.join(projectDir, "package.json"))) {
    stop("PROJECT_NOT_FOUND", `${projectDir} is not a project folder`);
  }
  if (command === "fecha" && !message) {
    stop("MISSING_MESSAGE", "fecha needs the commit message");
  }
  return { command, projectDir, message };
}

function git(projectDir, args) {
  return execFileSync("git", args, { cwd: projectDir, stdio: "pipe" })
    .toString()
    .trim();
}

function build(projectDir) {
  try {
    const output = execSync("npm run build 2>&1", {
      cwd: projectDir,
      stdio: "pipe",
    });
    console.log(output.toString().trim());
    console.log("✅ Build passed");
  } catch (error) {
    console.log(String(error.stdout || error.message).trim());
    stop("BUILD_FAILED", "fix the errors above and run again");
  }
}

function close(projectDir, message) {
  build(projectDir);
  try {
    git(projectDir, ["add", "-A"]);
    if (!git(projectDir, ["status", "--porcelain"])) {
      stop("NOTHING_TO_COMMIT", "the module changed no file");
    }
    git(projectDir, ["commit", "-m", message]);
    console.log(
      `✅ Module committed: ${git(projectDir, ["rev-parse", "--short", "HEAD"])} ${message}`,
    );
  } catch (error) {
    stop("GIT_FAILED", String(error.stderr || error.message).trim());
  }
}

function resume(projectDir) {
  try {
    if (git(projectDir, ["status", "--porcelain"])) {
      git(projectDir, ["stash", "push", "-u", "-m", STASH_MESSAGE]);
      console.log("📦 Uncommitted changes saved: git stash list shows them");
    }
    console.log(
      `✅ Clean at ${git(projectDir, ["log", "-1", "--format=%h %s"])}`,
    );
  } catch (error) {
    stop("GIT_FAILED", String(error.stderr || error.message).trim());
  }
}

const { command, projectDir, message } = readArgs();
if (command === "build") build(projectDir);
else if (command === "fecha") close(projectDir, message);
else resume(projectDir);
