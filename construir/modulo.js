/*
 * File:           construir/modulo.js
 * Description:    Runs the four fixed commands of the autonomous build in a project folder: "build" runs the
 *                 project build; "fecha" runs the build and, only if it passes, removes the .gitkeep of every
 *                 folder that already has other entries, formats the Markdown documents with the project's
 *                 Prettier and commits every change with the given message; "retoma" saves uncommitted changes
 *                 in a stash, lists the saved files and returns the folder to the last commit; "mostra" only
 *                 reads: the state of the tree, the commits after a given commit, or after the last plan commit
 *                 when none is given, and the diff of src/ since it.
 * Description_pt: Roda os quatro comandos fixos da construção autônoma na pasta de um projeto: "build" roda o
 *                 build do projeto; "fecha" roda o build e, só se ele passar, apaga o .gitkeep de toda pasta que
 *                 já tem outro conteúdo, formata os documentos Markdown com o Prettier do projeto e faz o commit
 *                 de todas as mudanças com a mensagem dada; "retoma" guarda num stash as mudanças sem commit,
 *                 lista os arquivos guardados e devolve a pasta ao último commit; "mostra" só lê: o estado da
 *                 árvore, os commits depois de um commit dado, ou do último commit de plano quando nenhum é
 *                 dado, e o diff de src/ desde ele.
 */

const { execSync, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const COMMANDS = ["build", "fecha", "retoma", "mostra"];
const STASH_MESSAGE = "uncommitted changes saved by retoma";
const PLAN_COMMIT_PATTERN = "^docs: record (build|change) plan$";
const ROOT_SKIP = ["node_modules", ".git", "app"];
const PRETTIER_BIN = path.join(
  "node_modules",
  "prettier",
  "bin",
  "prettier.cjs",
);
const DOC_PATTERNS = ["docs/**/*.md", "README.md"];

function stop(code, detail) {
  console.error(`❌ ${code} — ${detail}`);
  process.exit(1);
}

function readArgs() {
  const [command, projectDir, value] = process.argv.slice(2);
  if (!COMMANDS.includes(command)) {
    stop(
      "INVALID_COMMAND",
      'usage: build <project> | fecha <project> "<message>" | retoma <project> | mostra <project> [commit]',
    );
  }
  if (!projectDir || !fs.existsSync(path.join(projectDir, "package.json"))) {
    stop("PROJECT_NOT_FOUND", `${projectDir} is not a project folder`);
  }
  if (command === "fecha" && !value) {
    stop("MISSING_MESSAGE", "fecha needs the commit message");
  }
  return { command, projectDir, value };
}

function git(projectDir, args) {
  return execFileSync("git", args, {
    cwd: projectDir,
    stdio: "pipe",
    maxBuffer: 64 * 1024 * 1024,
  })
    .toString()
    .trimEnd();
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
    const cleaned = removeStaleGitkeeps(projectDir);
    if (cleaned.length > 0) {
      console.log(`🧹 .gitkeep removed from: ${cleaned.join(", ")}`);
    }
  } catch (error) {
    stop("CLEANUP_FAILED", String(error.message).trim());
  }
  formatDocs(projectDir);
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

function formatDocs(projectDir) {
  const prettier = path.join(projectDir, PRETTIER_BIN);
  if (!fs.existsSync(prettier)) {
    console.log(
      "⚠️ Prettier is not installed in the project: documents not formatted",
    );
    return;
  }
  try {
    execFileSync(
      process.execPath,
      [
        prettier,
        "--write",
        "--log-level",
        "warn",
        "--no-error-on-unmatched-pattern",
        ...DOC_PATTERNS,
      ],
      { cwd: projectDir, stdio: "pipe" },
    );
    console.log("🎨 Documents formatted with the project's Prettier");
  } catch (error) {
    stop("FORMAT_FAILED", String(error.stderr || error.message).trim());
  }
}

function resume(projectDir) {
  try {
    const changed = changedFiles(projectDir);
    if (changed.length > 0) {
      git(projectDir, ["stash", "push", "-u", "-m", STASH_MESSAGE]);
      console.log(
        `📦 Saved to stash "${STASH_MESSAGE}": ${changed.join(", ")}`,
      );
    }
    console.log(
      `✅ Clean at ${git(projectDir, ["log", "-1", "--format=%h %s"])}`,
    );
  } catch (error) {
    stop("GIT_FAILED", String(error.stderr || error.message).trim());
  }
}

function show(projectDir, given) {
  const since = given || lastPlanCommit(projectDir);
  try {
    git(projectDir, ["rev-parse", "--verify", "--quiet", `${since}^{commit}`]);
  } catch {
    stop("INVALID_COMMIT", `${since} is not a commit of this project`);
  }
  try {
    const changed = changedFiles(projectDir);
    console.log(
      changed.length > 0
        ? `🌳 Tree with uncommitted changes: ${changed.join(", ")}`
        : "🌳 Tree clean",
    );
    const commits = git(projectDir, [
      "log",
      "--reverse",
      "--format=%h %s",
      `${since}..HEAD`,
    ]);
    console.log(
      commits
        ? `📜 Commits after ${since}:\n${commits}`
        : `📜 No commits after ${since}`,
    );
    const diff = git(projectDir, ["diff", since, "HEAD", "--", "src"]);
    console.log(
      diff
        ? `🔍 Diff of src/ from ${since} to HEAD:\n${diff}`
        : `🔍 No change in src/ from ${since} to HEAD`,
    );
  } catch (error) {
    stop("GIT_FAILED", String(error.stderr || error.message).trim());
  }
}

function lastPlanCommit(projectDir) {
  let plan = "";
  try {
    plan = git(projectDir, [
      "log",
      "-1",
      "--format=%h %s",
      "-E",
      `--grep=${PLAN_COMMIT_PATTERN}`,
    ]);
  } catch (error) {
    stop("GIT_FAILED", String(error.stderr || error.message).trim());
  }
  if (!plan)
    stop("NO_PLAN_COMMIT", "no build or change plan commit in this project");
  console.log(`📍 From the last plan commit: ${plan}`);
  return plan.split(" ")[0];
}

function changedFiles(projectDir) {
  return git(projectDir, ["status", "--porcelain", "--untracked-files=all"])
    .split("\n")
    .filter(Boolean)
    .map((line) => line.slice(3).split(" -> ").pop());
}

function removeStaleGitkeeps(projectDir) {
  const removed = [];
  const walk = (dir, isRoot) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    entries
      .filter((entry) => entry.isDirectory())
      .filter((entry) => !(isRoot && ROOT_SKIP.includes(entry.name)))
      .forEach((entry) => walk(path.join(dir, entry.name), false));
    const names = entries.map((entry) => entry.name);
    if (names.includes(".gitkeep") && names.length > 1) {
      fs.rmSync(path.join(dir, ".gitkeep"));
      removed.push(path.relative(projectDir, dir).split(path.sep).join("/"));
    }
  };
  walk(projectDir, true);
  return removed;
}

const { command, projectDir, value } = readArgs();
if (command === "build") build(projectDir);
else if (command === "fecha") close(projectDir, value);
else if (command === "retoma") resume(projectDir);
else show(projectDir, value);
