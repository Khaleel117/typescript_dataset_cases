//{fact rule=code-injection@v1.0 defects=0}

export function safeDeserialize(value: string) {
  return JSON.parse(value);
}

//{/fact}

//{fact rule=code-injection@v1.0 defects=0}

const _ = require("lodash");
export function safeGetter(object: any, path: any) {
  return _.get(object, path);
}

//{/fact}
