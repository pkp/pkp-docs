import { readFileSync } from "node:fs";
import YAML from 'yaml';

/**
 * Preserve YAML data structure while simplifying templating.
 */
export default {
  dev: function () {
    const file = readFileSync('./src/_data/dev.yml', 'utf8');
    return YAML.parse(file).cards;
  },
  index: function () {
    const file = readFileSync('./src/_data/index.yml', 'utf8');
    return YAML.parse(file).apps;
  },
};
