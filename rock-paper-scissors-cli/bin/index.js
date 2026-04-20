#!/usr/bin/env node

import { program } from "commander";
import gameState from "../src/lib/state.js";
import { showMainMenu } from "../src/lib/gameLogic.js";

async function run() {
  await showMainMenu(gameState);
}

run();

program.parse(process.argv);